// 小工具产物静态校验：按 zip-artifact-spec.md / device-capabilities.md / js-compatibility.md
// 核对 dist 产物是否满足容器约束（体积门禁由 audit_artifact.mjs 负责）。
// 用法：node scripts/verify-minitool.mjs [dist目录]
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { resolve, extname, join } from 'node:path'

const dir = process.argv[2] ?? 'dist'
let errors = 0
const fail = (msg) => { console.error('  [FAIL] ' + msg); errors++ }
const pass = (msg) => console.log('  [OK] ' + msg)

// —— 1. 包结构 ——
console.log('== 1. 包结构 ==')
const htmlPath = resolve(dir, 'index.html')
try {
  readFileSync(htmlPath, 'utf8')
  pass('index.html 位于根目录')
} catch {
  fail('缺少根目录 index.html')
}
const allowed = new Set(['.html', '.css', '.js', '.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg', '.woff', '.woff2', '.json'])
const banned = new Set(['.map', '.node_modules'])
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]))
const files = walk(dir)
for (const f of files) {
  const ext = extname(f).toLowerCase()
  if (banned.has(ext) || /node_modules|\.DS_Store|vite\.config|webpack\.config/.test(f)) fail('禁止文件: ' + f)
  if (!allowed.has(ext)) fail('不支持的文件类型: ' + f)
}
if (errors === 0) pass(`文件类型全部合规（共 ${files.length} 个文件）`)

// —— 2. index.html ——
console.log('== 2. index.html ==')
const html = readFileSync(htmlPath, 'utf8')
if (/<!doctype html>/i.test(html)) pass('含 <!DOCTYPE html>')
else fail('缺少 <!DOCTYPE html>')
if (/lang="zh-CN"/.test(html)) pass('lang="zh-CN"')
else fail('缺少 lang="zh-CN"')
if (/charset=["']?utf-8/i.test(html)) pass('charset=UTF-8')
else fail('缺少 charset=UTF-8')
if (/width=device-width/.test(html) && /initial-scale=1/.test(html) && /viewport-fit=cover/.test(html)) pass('viewport 含 device-width/initial-scale/viewport-fit=cover')
else fail('viewport 不符合模板要求')
if (/<script(?![^>]*\bsrc=)[^>]*>[\s\S]*?<\/script>/i.test(html)) fail('存在内联 <script>（容器 CSP 禁止）')
else pass('无内联 <script>')
if (/type="module"/i.test(html)) fail('存在 type="module" 脚本（须为经典脚本）')
else pass('脚本均为经典引用')
const headSection = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? ''
if (/<script/i.test(headSection)) fail('脚本位于 <head>：经典脚本会先于挂载点 #root 执行，导致 createRoot(null) 黑屏')
else pass('脚本不在 <head> 中（挂载点先于脚本解析）')
const bodyHtml = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? ''
const rootIdx = bodyHtml.indexOf('id="root"')
const scriptIdx = bodyHtml.search(/<script\b/i)
if (rootIdx !== -1 && scriptIdx !== -1 && rootIdx < scriptIdx) pass('#root 挂载点位于脚本之前')
else fail('#root 须存在于 body 且位于脚本引用之前')
if (/\sonclick=|javascript:/i.test(html)) fail('存在行内事件 / javascript: URI')
else pass('无行内事件与 javascript: URI')
if (/<base\s/i.test(html)) fail('存在 <base href>（禁止）')
else pass('无 <base>')
if (/<iframe|<object/i.test(html)) fail('存在 iframe/object（禁止）')
else pass('无 iframe/object')
if (/<meta[^>]+http-equiv=["']content-security-policy/i.test(html)) fail('自建 CSP meta（由容器管理）')
else pass('无自建 CSP meta')
const extRef = html.match(/(?:src|href)=["']https?:\/\/[^"']+["']/gi)
if (extRef) fail('外部引用: ' + extRef.join(', '))
else pass('无 http(s) 外部引用')
const absRef = html.match(/(?:src|href)=["']\/[^"']*["']/g)
if (absRef) fail('绝对路径引用: ' + absRef.join(', '))
else pass('资源引用均为相对路径')

// —— 3. JS 兼容与禁用能力 ——
console.log('== 3. JS（语法解析 + 禁用能力扫描）==')
const jsFiles = files.filter((f) => f.endsWith('.js'))
let allJs = ''
for (const f of jsFiles) allJs += readFileSync(f, 'utf8')
try {
  // 经典脚本模式下能否解析（捕获 import.meta / import / export 等 ESM 语法）
  new Function(allJs)
  pass(`全部 ${jsFiles.length} 个 JS 可作经典脚本解析（无 ESM 语法）`)
} catch (e) {
  fail('经典脚本解析失败: ' + e.message)
}
const bannedPatterns = [
  ['import.meta', /import\.meta/g],
  ['import/export 语句', /(^|\n)\s*(import|export)\s/g],
  ['fetch()', /fetch\(/g],
  ['XMLHttpRequest', /XMLHttpRequest/g],
  ['new WebSocket(', /new WebSocket\(/g],
  ['new EventSource(', /new EventSource\(/g],
  ['RTCPeerConnection', /RTCPeerConnection/g],
  ['navigator.geolocation', /navigator\.geolocation/g],
  ['document.execCommand', /document\.execCommand/g],
  ['navigator.bluetooth/usb/hid/serial', /navigator\.(bluetooth|usb|hid|serial)/g],
  ['getBattery/connection/credentials/locks', /navigator\.(getBattery|connection|credentials|locks)/g],
  ['enumerateDevices/getDisplayMedia', /(enumerateDevices|getDisplayMedia)/g],
  ['storage.persist / serviceWorker', /(storage\.persist|serviceWorker)/g],
  ['new Worker(', /new Worker\(/g],
  ['传感器 (Accelerometer/Gyroscope/DeviceMotion)', /(new Accelerometer\(|new Gyroscope\(|DeviceMotionEvent|DeviceOrientationEvent)/g],
  ['requestFullscreen', /requestFullscreen/g],
  ['eval( / new Function(', /(^|[^.\w])eval\(|new Function\(/g],
  ['WebAssembly', /WebAssembly/g],
  ['window.open( / window.prompt', /window\.open\(|window\.prompt\(/g],
  ['location.href = / location.assign(', /location\.(href|assign)\s*=[^=]/g],
  ['target="_blank"', /target=("_blank"|_blank)/g],
  ['a[download]', /<a[^>]+download/g],
  ['replaceAll(', /replaceAll\(/g],
  ['Array.at(', /\.at\(/g],
  ['Object.hasOwn(', /Object\.hasOwn\(/g],
  ['structuredClone(', /structuredClone\(/g],
]
let hitCount = 0
for (const [name, re] of bannedPatterns) {
  const m = allJs.match(re)
  if (m) { fail(`${name}: ${m.length} 处`); hitCount += m.length }
}
if (hitCount === 0) pass('禁用能力 / ESM 语法 / ES2018+ 新 API 扫描：全部 0 命中')
// 特例（多平台策略）：navigator.clipboard 允许出现，但必须经 window.xhs 门控（容器内不可达）
const cb = allJs.match(/navigator\.clipboard/g)
if (cb) console.log(`  [WARN] navigator.clipboard: ${cb.length} 处——须人工确认已用 window.xhs 门控，容器内不可达`)
else pass('navigator.clipboard：0 命中')

// —— 4. CSS ——
console.log('== 4. CSS ==')
for (const f of files.filter((f) => f.endsWith('.css'))) {
  const css = readFileSync(f, 'utf8')
  if (/url\(\s*['"]?https?:\/\//.test(css)) fail(`${f}: 含外链图片`)
  else pass(`${f}: 无外部图片引用`)
}

// —— 5. 体积概览 ——
console.log('== 5. 体积概览 ==')
let total = 0
for (const f of files) total += statSync(f).size
console.log(`  产物合计: ${(total / 1024).toFixed(1)} KiB（zip 门禁 10 MiB，建议 2 MiB 内）`)
for (const f of jsFiles) {
  const sz = statSync(f).size
  if (sz > 2 * 1024 * 1024) console.log(`  [WARN] ${f}: ${(sz / 1024).toFixed(1)} KiB 超过 2 MiB 风险提示线`)
}

console.log(errors === 0 ? '\n校验结论：全部通过' : `\n校验结论：存在 ${errors} 项问题`)
process.exit(errors === 0 ? 0 : 1)
