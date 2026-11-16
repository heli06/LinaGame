// 爱奇艺轻互动产物静态校验：结构、入口、资源路径与受限代码。
// 用法：node scripts/validate-iqiyi.mjs [dist-iqiyi]
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(process.argv[2] ?? 'dist-iqiyi')
const errors = []
const warnings = []
if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
  console.error(`ERROR: 产物目录不存在: ${root}`)
  process.exit(2)
}

const allowedExt = new Set(['.html', '.css', '.js', '.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg', '.woff', '.woff2', '.json'])
const files = []
function walk(current) {
  for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
    const full = path.join(current, entry.name)
    if (entry.isDirectory()) walk(full)
    else if (entry.isFile()) files.push(path.relative(root, full).split(path.sep).join('/'))
  }
}
walk(root)

if (!files.includes('index.html')) errors.push('index.html 必须位于产物根目录')
for (const rel of files) {
  if (rel.startsWith('/') || rel.includes('..') || rel.includes('\\')) {
    errors.push(`不安全路径: ${rel}`)
    continue
  }
  if (!/^[\x20-\x7e]+$/.test(rel)) warnings.push(`非 ASCII 文件名可能影响上传兼容: ${rel}`)
  const ext = path.extname(rel).toLowerCase()
  if (!allowedExt.has(ext)) errors.push(`不允许的文件类型: ${rel}`)
  if (rel.startsWith('css/') && ext !== '.css') errors.push(`css/ 目录只应放样式: ${rel}`)
  if (rel.startsWith('js/') && ext !== '.js') errors.push(`js/ 目录只应放脚本: ${rel}`)
}

const html = fs.existsSync(path.join(root, 'index.html'))
  ? fs.readFileSync(path.join(root, 'index.html'), 'utf8')
  : ''
if (html) {
  if (!/<!doctype html>/i.test(html)) errors.push('index.html 缺少 <!DOCTYPE html>')
  if (!/<html[^>]*\blang="zh-CN"/i.test(html)) errors.push('index.html 缺少 lang="zh-CN"')
  if (!/<meta[^>]*charset="UTF-8"/i.test(html)) errors.push('index.html 缺少 charset=UTF-8')
  if (!/width=device-width[^"]*initial-scale=1\.0/i.test(html)) {
    warnings.push('viewport 建议包含 width=device-width, initial-scale=1.0')
  }
  if (!/href="\.\/css\/app\.css"/i.test(html)) errors.push('样式必须引用 ./css/app.css')
  if (!/src="\.\/js\/app\.js"/i.test(html)) errors.push('脚本必须引用 ./js/app.js')
  if (/<script\b(?![^>]*\bsrc=)[^>]*>/i.test(html)) errors.push('禁止内联 <script>')
  if (/\btype="module"/i.test(html)) errors.push('禁止 type="module" 脚本')
  if (/\son[a-z]+="/i.test(html)) errors.push('禁止行内事件属性（如 onclick="")')
  if (!/webplatform\/jssdk\/iqiyi\.js/.test(html)) {
    warnings.push('未检测到 iqiyi.js；若未使用任何端能力则可不加')
  }
  // 只允许官方 JSSDK 一个外部脚本
  const externalScripts = [...html.matchAll(/<script[^>]*\bsrc="(https?:\/\/[^"]+)"/gi)].map((m) => m[1])
  for (const url of externalScripts) {
    if (!url.startsWith('https://static-d.iqiyi.com/webplatform/jssdk/iqiyi.js')) {
      errors.push(`不允许的外部脚本: ${url}`)
    }
  }
  if (/<iframe\b|<object\b/i.test(html)) errors.push('禁止 iframe / object')
  if (/<base\b/i.test(html)) errors.push('禁止 <base>')
}

const textFiles = files.filter((f) => /\.(html|css|js|json)$/i.test(f))
let textTotal = 0
const forbidden = [
  ['eval(', /eval\s*\(/],
  ['new Function(', /new\s+Function\s*\(/],
  ['WebAssembly', /WebAssembly/],
  ['import.meta', /import\.meta/],
  ['location.href 赋值', /\blocation\.href\s*=(?!=)/],
  ['location.assign', /location\.assign\s*\(/],
  ['window.open', /window\.open\s*\(/],
  ['document.write', /document\.write\s*\(/],
]
let hasStorageBridge = false
let hasStorageFallback = false
for (const rel of textFiles) {
  const full = path.join(root, rel)
  const size = fs.statSync(full).size
  textTotal += size
  const text = fs.readFileSync(full, 'utf8')
  for (const [label, re] of forbidden) {
    if (re.test(text)) errors.push(`${rel}: 命中受限代码 ${label}`)
  }
  if (/\bnativeCallback\s*\(/.test(text) && /['"]Storage['"]/.test(text)) hasStorageBridge = true
  if (/localStorage/.test(text)) hasStorageFallback = true
  // 非官方来源的外部 URL（命名空间/错误提示字符串为已知良性）
  const urls = [...text.matchAll(/https?:\/\/[^"'\s)<>]+/g)].map((m) => m[0])
  const badUrls = urls.filter(
    (u) =>
      !u.startsWith('https://static-d.iqiyi.com/webplatform/jssdk/iqiyi.js') &&
      !u.startsWith('http://www.w3.org/') &&
      !u.startsWith('https://reactjs.org/docs/error-decoder.html') &&
      !u.startsWith('https://github.com/pmndrs/zustand/discussions/1937'),
  )
  if (badUrls.length) warnings.push(`${rel}: 外部 URL 需真机确认: ${[...new Set(badUrls)].slice(0, 5).join(', ')}`)
}
if (!hasStorageBridge) errors.push('未检测到 Storage / nativeCallback 接入')
if (!hasStorageFallback) warnings.push('未检测到 localStorage 降级')
if (textTotal > 5 * 1024 * 1024) warnings.push(`HTML/CSS/JS/JSON 合计 ${(textTotal / 1048576).toFixed(2)} MiB，建议检查是否混入大数据`)

for (const message of warnings) console.log(`WARN: ${message}`)
for (const message of errors) console.log(`ERROR: ${message}`)
if (errors.length) {
  console.log(`FAILED: ${errors.length} error(s), ${warnings.length} warning(s)`)
  process.exit(1)
}
console.log(`PASS: ${files.length} file(s), ${warnings.length} warning(s)`)
