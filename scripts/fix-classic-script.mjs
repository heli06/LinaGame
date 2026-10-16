// 构建后处理：使产物可在小工具容器中离线运行（经典脚本，无 import.meta）。
// 1) index.html：移除 <script> 的 type="module" 与 crossorigin 标记（容器 CSP 仅支持外置经典脚本）；
//    并把脚本引用从 <head> 移到 body 末尾——module 默认延迟执行，而经典脚本在 head 中会
//    立即执行，此时挂载点 <div id="root"> 尚未解析，createRoot(null) 抛错导致黑屏；
// 2) dist/assets/*.js：防御性兜底——若 Vite 因相对 base 产出 new URL("x", import.meta.url).href，
//    改写为相对文档的字面量 "./assets/x"；仍残留 import.meta 时报错提醒。
// 用法：node scripts/fix-classic-script.mjs [dist目录]
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'

const dir = process.argv[2] ?? 'dist'

// —— 1. index.html ——
const htmlPath = resolve(dir, 'index.html')
let html = readFileSync(htmlPath, 'utf8')
let changed = false

// 1a. 去除 module/crossorigin 标记
const stripped = html
  .replace(/(<script\b[^>]*?)\s+type="module"/g, '$1')
  .replace(/(<(?:script|link)\b[^>]*?)\s+crossorigin(="anonymous")?/g, '$1')
if (stripped !== html) {
  html = stripped
  changed = true
  console.log('[fix-classic-script] 已移除 module/crossorigin 标记')
}

// 1b. 把脚本引用移到 body 末尾（经典脚本需等挂载点存在）
const scriptTag = html.match(/<script\b[^>]*\bsrc=[^>]*><\/script>/i)
if (scriptTag) {
  html = html.replace(scriptTag[0], '')
  html = html.replace(/<\/body>/i, `  ${scriptTag[0]}\n</body>`)
  changed = true
  console.log('[fix-classic-script] 脚本引用已移至 body 末尾')
}

if (changed) writeFileSync(htmlPath, html)
else console.log('[fix-classic-script] index.html 无需修改')

// —— 2. JS 兜底改写 ——
const assetsDir = resolve(dir, 'assets')
let fixed = 0
for (const f of readdirSync(assetsDir)) {
  if (!f.endsWith('.js')) continue
  const p = resolve(assetsDir, f)
  let js = readFileSync(p, 'utf8')
  const before = js
  js = js.replace(
    /new URL\((['"])([^'"]+)\1\s*,\s*import\.meta\.url\)\.href/g,
    (all, _q, name) => `"./assets/${name}"`,
  )
  if (js !== before) {
    writeFileSync(p, js)
    fixed++
    console.log(`[fix-classic-script] ${f}: 改写了残留的 import.meta.url 资源引用`)
  }
  if (/import\.meta/.test(js)) {
    console.error(`[fix-classic-script] 错误：${f} 仍含 import.meta，经典脚本无法解析，需人工处理`)
    process.exitCode = 1
  }
}
if (!fixed) console.log('[fix-classic-script] JS 内无 import.meta.url 残留')
