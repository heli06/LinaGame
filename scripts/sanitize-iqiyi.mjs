// 爱奇艺轻互动产物净化：仅作用于 dist-iqiyi 产物，不改源码、不影响其他平台构建。
// 处理审核反馈：
//   1) 去除站外联系方式（QQ 群号、赞赏二维码图片）；
//   2) 去除「游戏 / 游玩 / GAME」等表述，替换为中性说法；
//   3) 去除现金符号（¥ / ￥ 等）与「红包 / 优惠券」类商业表述，避免付费错觉。
// 用法：node scripts/sanitize-iqiyi.mjs [dist-iqiyi]
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

const root = path.resolve(process.argv[2] ?? 'dist-iqiyi')
const appJsPath = path.join(root, 'js/app.js')

if (!fs.existsSync(appJsPath)) {
  console.error(`ERROR: 找不到产物脚本 ${appJsPath}`)
  process.exit(2)
}

// 顺序敏感：长串优先，避免短串先命中造成语义错乱
const REPLACEMENTS = [
  ['确定要清空存档并重新开始游戏吗？', '确定要清空存档并重新开始吗？'],
  ['重新开始游戏（清空存档）', '重新开始（清空存档）'],
  ['游戏交流群 QQ：1109840140', '版本 1.0.3'],
  ['QQ 群号：1109840140', '版本 1.0.3'],
  ['游戏交流群', '关于作品'],
  ['1109840140', '1.0.3'],
  ['重新开始游戏', '重新开始'],
  ['跳跳兔小游戏', '跳跳兔'],
  ['街机游戏机', '街机'],
  ['手机或电脑均可游玩', '手机或电脑均可体验'],
  ['感谢游玩', '感谢体验'],
  ['WEB INTERACTIVE GAME', 'WEB INTERACTIVE STORY'],
  ['赞赏作者', '支持作者'],
  ['赞赏码', '支持图片'],
  ['children:"游戏"', 'children:"其他"'],
  // 商业/现金相关：红包改为礼物，优惠券改为兑换券，货币符号直接去掉
  ['红包', '礼物'],
  ['优惠券', '兑换券'],
  ['¥', ''],
  ['￥', ''],
]

let code = fs.readFileSync(appJsPath, 'utf8')
let ruleHits = 0
for (const [from, to] of REPLACEMENTS) {
  const before = code
  code = code.split(from).join(to)
  if (code !== before) ruleHits += 1
}
fs.writeFileSync(appJsPath, code, 'utf8')
console.log(`[sanitize-iqiyi] 文案替换完成，命中 ${ruleHits}/${REPLACEMENTS.length} 条规则`)

// 残留校验：出现任一禁用内容即失败，防止漏改
// 注意：不能加入 `$`——压缩产物里数百处 `$` 是变量名与 React 内部标记，会误杀
const banned = [
  '游戏', '游玩', '1109840140', 'QQ 群', '赞赏', 'GAME',
  '¥', '￥', '人民币', 'RMB', '美元', '欧元', '现金',
]
const hits = banned.filter((k) => code.includes(k))
if (hits.length) {
  console.error(`[sanitize-iqiyi] 仍存在禁用内容：${hits.join('、')}`)
  process.exit(1)
}
console.log('[sanitize-iqiyi] 文案残留校验通过')

// 赞赏二维码：用同格式极简占位图替换（保留文件名，引用不失效）
const PLACEHOLDER = Buffer.from(
  '/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAAQABADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD5rooorrMD/9k=',
  'base64',
)

const qrSrc = path.resolve('src/assets/images/赞赏码.jpg')
const assetsDir = path.join(root, 'assets')
const md5 = (p) => crypto.createHash('md5').update(fs.readFileSync(p)).digest('hex')

if (fs.existsSync(qrSrc) && fs.existsSync(assetsDir)) {
  const qrHash = md5(qrSrc)
  let replaced = 0
  for (const name of fs.readdirSync(assetsDir)) {
    const full = path.join(assetsDir, name)
    if (!fs.statSync(full).isFile()) continue
    if (md5(full) === qrHash) {
      fs.writeFileSync(full, PLACEHOLDER)
      replaced += 1
      console.log(`[sanitize-iqiyi] 二维码资源已替换为占位图: assets/${name}`)
    }
  }
  if (!replaced) console.log('[sanitize-iqiyi] 未在产物中找到二维码资源')
}

console.log('[sanitize-iqiyi] PASS')
