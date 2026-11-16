// 爱奇艺轻互动产物后处理：按 SKILL.md 在应用脚本前引入官方 JSSDK。
// 用法：node scripts/fix-iqiyi-package.mjs [dist-iqiyi]
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const dir = process.argv[2] ?? 'dist-iqiyi'
const htmlPath = resolve(dir, 'index.html')
let html = readFileSync(htmlPath, 'utf8')

const SDK =
  '<script type="text/javascript" src="https://static-d.iqiyi.com/webplatform/jssdk/iqiyi.js"></script>'

if (!/href="\.\/css\/app\.css"/i.test(html)) {
  throw new Error('[fix-iqiyi-package] 缺少 ./css/app.css 引用')
}
const appScript = html.match(/<script\b[^>]*\bsrc="\.\/js\/app\.js"[^>]*><\/script>/i)
if (!appScript) {
  throw new Error('[fix-iqiyi-package] 缺少 ./js/app.js 经典脚本引用')
}
if (/\btype="module"/i.test(appScript[0])) {
  throw new Error('[fix-iqiyi-package] 爱奇艺产物不得使用 type="module"')
}

if (html.includes('webplatform/jssdk/iqiyi.js')) {
  console.log('[fix-iqiyi-package] iqiyi.js 已存在')
} else {
  html = html.replace(appScript[0], `  ${SDK}\n  ${appScript[0]}`)
  writeFileSync(htmlPath, html)
  console.log('[fix-iqiyi-package] 已在应用脚本前引入 iqiyi.js')
}
