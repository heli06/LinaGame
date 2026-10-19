/** 剧情 flag 常量集中定义 */

export const F = {
  gameStarted: 'gameStarted',
  groupOpened: 'groupOpened',
  contactedLina: 'contactedLina',
  act1ChatDone: 'act1ChatDone',
  orderSuggested: 'orderSuggested',

  orderOldPlaced: 'orderOldPlaced',
  orderOldDone: 'orderOldDone',
  riderReported: 'riderReported',
  askedGroupMoving: 'askedGroupMoving',
  knowsMoved: 'knowsMoved',
  knowsPizza: 'knowsPizza',
  knowsCommunity: 'knowsCommunity',
  knowsRoomNo: 'knowsRoomNo',
  knowsCampusHint: 'knowsCampusHint',
  orderNewPlaced: 'orderNewPlaced',
  orderNewDone: 'orderNewDone',
  riderReportedNew: 'riderReportedNew',
  act2Reported: 'act2Reported',

  suspectsOvertime: 'suspectsOvertime',
  tutuVolunteers: 'tutuVolunteers',
  knowsCompany: 'knowsCompany',
  knowsCampus: 'knowsCampus',
  sentCampusToTutu: 'sentCampusToTutu',
  tutuAtGate: 'tutuAtGate',
  officialLinked: 'officialLinked',

  loggedIn: 'loggedIn',
  visitorSent: 'visitorSent',
  tutuFound: 'tutuFound',

  complaintPlanned: 'complaintPlanned',
  yinlangInstalled: 'yinlangInstalled',
  complaintSent: 'complaintSent',
  vipGot: 'vipGot',
  svipGot: 'svipGot',
  serviceConnected: 'serviceConnected',
  contactGiven: 'contactGiven',

  linaReturned: 'linaReturned',
  linaExplained: 'linaExplained',
  testStarted: 'testStarted',
  /** 开屏"跳过"按钮尺寸：存在=大按钮，缺失=小按钮（测试中由莉娜切换配置控制） */
  skipBig: 'skipBig',
  /** 第 5 轮（最终轮）测试通过：玩家帮莉娜完成最终测试 */
  testDone: 'testDone',
  /** 测试答题错误导致的坏结局（区别于校园错填支线的 badEnded） */
  testFailed: 'testFailed',
  gameEnded: 'gameEnded',
  badEnded: 'badEnded',
  eggGenshin: 'eggGenshin',
  eggTakeout: 'eggTakeout',
  /** 已兑换「明星桌面壁纸」（莉娜加班废案照），仅用于积分商城展示状态 */
  eggWallpaper: 'eggWallpaper',
} as const

export const APPS = {
  wechat: { name: '微鸟', color: '#07C160', icon: 'chat' },
  taobao: { name: '淘了个宝', color: '#FF7043', icon: 'bag' },
  map: { name: '雀得地图', color: '#10AEFF', icon: 'map' },
  appstore: { name: '应用商店', color: '#3D7BFF', icon: 'store' },
  sms: { name: '短信', color: '#4CAF50', icon: 'sms' },
  contacts: { name: '电话', color: '#22C55E', icon: 'phone' },
  yinlang: { name: '音浪', color: '#7C3AED', icon: 'wave' },
  genshin: { name: '原神', color: '#4CC3F0', icon: 'game' },
} as const

export type AppId = keyof typeof APPS

/** 会话 → 所属 APP（用于红点归属） */
export const CONV_APP: Record<string, string> = {
  group: 'wechat',
  lina: 'wechat',
  tutu: 'wechat',
  official: 'wechat',
  rider: 'sms',
  ylservice: 'sms',
  10086: 'sms',
}
