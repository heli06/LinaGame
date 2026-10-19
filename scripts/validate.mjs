// 基础数据检查：校验 package.json 关键字段与剧情数据文件是否齐备。
// 供 package.json 的 scripts.validate 调用；无独立试玩数据，正式与试玩共用同一份校验。
import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'

const root = process.cwd()
const errors = []

let pkg
try {
  pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'))
} catch (e) {
  console.error('无法读取或解析 package.json：', e.message)
  process.exit(1)
}

if (!pkg.slug || !/^[a-z0-9][a-z0-9-]{0,62}$/.test(pkg.slug)) {
  errors.push('package.json 的 slug 缺失或格式不正确（应为小写字母/数字/连字符）')
}
if (!pkg.version || !/^(?=.{1,16}$)[a-z0-9]+(?:[.-][a-z0-9]+)*$/.test(pkg.version)) {
  errors.push('package.json 的 version 缺失或格式不正确')
}
if (pkg.data_ver === undefined || pkg.data_ver === null || String(pkg.data_ver).trim() === '') {
  errors.push('package.json 的 data_ver 缺失')
}

const dataDir = resolve(root, 'src/story/data')
if (!existsSync(dataDir)) {
  errors.push('未找到剧情数据目录 src/story/data')
} else {
  const acts = readdirSync(dataDir).filter((f) => f.endsWith('.ts'))
  if (acts.length === 0) errors.push('src/story/data 下没有剧情数据文件')
}

const entry = resolve(root, 'src/main.tsx')
if (!existsSync(entry)) errors.push('未找到入口文件 src/main.tsx')

if (errors.length) {
  console.error('数据检查未通过：')
  for (const e of errors) console.error(' - ' + e)
  process.exit(1)
}
console.log('数据检查通过')
