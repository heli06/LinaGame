/** 谜题标准答案与输入归一化 */

/** 归一化：去空格、统一小写、去常见中西文标点（保留小数点与数字字母） */
export function normalize(s: string) {
  return s
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/[，、;；!！?？:："'""''()（）【】\[\]]/g, '')
}

export const OLD_ADDRESS = '望春小区3栋2单元501'
export const LINA_COMMUNITY = '永安社区'
export const LINA_ROOM = '1304'
export const CORRECT_ADDRESS = '永安社区7栋2单元1304'

/** 下单地址分类：old=旧地址支线 correct=正确地址 unknown=地址不对 */
export function classifyAddress(input: string): 'old' | 'correct' | 'unknown' {
  const n = normalize(input)
  const hasYongan = n.includes('永安')
  const hasRoom = n.includes('1304')
  if (hasYongan && hasRoom) return 'correct'
  if (n.includes('望春')) return 'old'
  return 'unknown'
}

/** 工号：访谈文章照片拍到左半 1037，朋友圈入职照拍到右半 258，拼合为 1037258 */
export const BADGE_LEFT = '1037'
export const BADGE_RIGHT = '258'
export const BADGE_FULL = '1037258'

export function checkBadge(input: string) {
  return normalize(input).replace(/-/g, '') === BADGE_FULL
}

/**
 * 密码：无理数文章 + 昵称"孤独的根号十三"
 * √13 ≈ 3.605551275463989，账号"音浪"缩写 Yl（大写Y小写l）
 * 宽松接受 3.6 开头的任意精度展开 + Yl
 */
export const IRRATIONAL_VALUE = '3.605551275463989'

export function checkPassword(input: string) {
  const n = normalize(input)
  if (!n.endsWith('yl')) return false
  const num = n.slice(0, -2)
  if (!/^3\.6\d*$/.test(num)) return false
  // 至少要写到 3.605 以上，防止只猜 3.6 蒙对
  return num.length >= 5
}

/** 群里给兔兔发公司地址：需要包含"云栖" */
export function checkCampusAnswer(input: string) {
  return normalize(input).includes('云栖')
}

/** 雀得地图搜索关键词分类 */
export type MapQuery = 'pizza' | 'community' | 'company' | 'none'

export function classifyMapQuery(keyword: string): MapQuery {
  const n = normalize(keyword)
  if (n.includes('达美') || n.includes('披萨') || n.includes('网商路') || n.includes('pizza')) return 'pizza'
  if (n.includes('永安') || n.includes('社区')) return 'community'
  if (n.includes('音浪') || n.includes('公司')) return 'company'
  return 'none'
}

/** 聊天记录搜索关键词是否命中剧情线索 */
export function chatSearchHit(keyword: string) {
  const n = normalize(keyword)
  return {
    moved: n.includes('搬家') || n.includes('搬'),
    pizza: n.includes('披萨') || n.includes('达美') || n.includes('外卖') || n.includes('楼下'),
    campus: n.includes('园区') || n.includes('工位') || n.includes('中间') || n.includes('通勤'),
    password: n.includes('密码') || n.includes('无理数') || n.includes('根号'),
    points: n.includes('积分') || n.includes('bug') || n.includes('反馈') || n.includes('激励'),
  }
}

/** 三轮测试问答场景 */
export interface TestRound {
  scenario: string
  correct: 'big' | 'small'
}

export const TEST_ROUNDS: TestRound[] = [
  {
    scenario: '第一位：北京用户，普通账户，打开了开屏广告——按钮是大是小？',
    correct: 'big',
  },
  {
    scenario: '第二位：杭州用户，但是SVIP账户——开屏广告按钮呢？',
    correct: 'big',
  },
  {
    scenario: '最后一位：杭州用户，普通账户。按钮是大是小？',
    correct: 'small',
  },
]
