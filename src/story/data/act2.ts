import { F } from '../flags'
import type { PendingMsg, Trigger } from '../types'
import { classifyAddress, chatSearchHit } from '../answers'

const g = (from: string, text: string, delay: number, at?: boolean): PendingMsg => ({
  conv: 'group',
  from,
  text,
  delay,
  at,
})

/** —— 下单分支：旧地址（支线）—— */
const orderOld: Trigger = {
  id: 'act2-orderOld',
  on: 'placeOrder',
  match: (p) => classifyAddress(p.addr) === 'old',
  effects: [
    { kind: 'flags', set: [F.orderOldPlaced, F.orderOldDone] },
    {
      kind: 'sms',
      from: 'rider',
      text: '【淘了个宝】您好，您的奶茶订单已送达望春小区3栋2单元501。骑手反馈：房门开着，屋里是空的。奶茶放在门把手上了，请联系收货人确认~',
      delay: 6,
      flag: F.riderReported,
    },
  ],
}

/** 玩家在群里询问搬家（预设快捷发送） */
const askMoving: Trigger = {
  id: 'act2-askMoving',
  on: 'askMoving',
  when: (flags) => flags.includes(F.riderReported),
  effects: [
    { kind: 'flags', set: [F.askedGroupMoving, F.knowsMoved] },
    {
      kind: 'push',
      msgs: [
        g('tutu', '啊？屋里是空的？？', 2),
        g('nailong', '哦对！莉娜前阵子搬家了，你是不是下成旧地址了', 3),
        g('tutu', '@许温泽 先搞清楚她新家在哪儿，再下个单吧', 3, true),
      ],
    },
  ],
}

/** —— 下单分支：正确地址（主线汇合点）—— */
const orderCorrect: Trigger = {
  id: 'act2-orderCorrect',
  on: 'placeOrder',
  match: (p) => classifyAddress(p.addr) === 'correct',
  effects: [
    { kind: 'flags', set: [F.orderNewPlaced, F.orderNewDone] },
    {
      kind: 'sms',
      from: 'rider',
      text: '【淘了个宝】您好，您的奶茶订单已送达永安社区7栋2单元1304。骑手反馈：敲门没人应，屋里没开灯，人好像不在家。奶茶放门口了，请及时联系收货人~',
      delay: 6,
      flag: F.riderReportedNew,
    },
  ],
}

/** 玩家在群里回"骑手说莉娜家里没人"后，群友才继续追问 */
const reportRider: Trigger = {
  id: 'act2-reportRider',
  on: 'reportRider',
  when: (flags) => flags.includes(F.riderReportedNew) && !flags.includes(F.act2Reported),
  effects: [
    { kind: 'flags', set: [F.act2Reported, F.suspectsOvertime, F.tutuVolunteers] },
    {
      kind: 'push',
      msgs: [
        g('dandan', '不在家？？这是跑哪儿去玩了[愤怒]', 4),
        g('bobo', '不要愤怒，愤怒会降低你的智慧', 3),
        g('nailong', '根据同为码农的经验……她会不会临时去加班了', 4),
        g('tutu', '要不我线下跑一趟，去她公司看看？', 4),
        g('bobo', '那我们就静候佳音了', 3),
        g('tutu', '搜了下她公司园区好多啊……！', 2),
        g('tutu', '@许温泽 你知道她在哪个园区吗？查到了私聊我', 4, true),
      ],
    },
  ],
}

/** —— 下单分支：地址不对 —— */
const orderUnknown: Trigger = {
  id: 'act2-orderUnknown',
  on: 'placeOrder',
  match: (p) => classifyAddress(p.addr) === 'unknown',
  effects: [
    {
      kind: 'sms',
      from: 'rider',
      text: '【淘了个宝】您好，您填写的地址好像不太对，请核对后重新下单',
      delay: 15,
    },
  ],
}

/** —— 线索：朋友圈 —— */
const viewMoments: Trigger = {
  id: 'act2-viewMoments',
  on: 'viewMoments',
  effects: [{ kind: 'flags', set: [F.knowsMoved] }],
}

/** —— 线索：聊天记录搜索 —— */
const searchMoved: Trigger = {
  id: 'act2-searchMoved',
  on: 'searchChat',
  match: (p) => chatSearchHit(p.keyword).moved,
  effects: [
    {
      kind: 'flags',
      set: [F.knowsMoved, F.knowsPizza],
    },
  ],
}

const searchPizza: Trigger = {
  id: 'act2-searchPizza',
  on: 'searchChat',
  match: (p) => chatSearchHit(p.keyword).pizza,
  effects: [{ kind: 'flags', set: [F.knowsPizza] }],
}

const searchCampus: Trigger = {
  id: 'act2-searchCampus',
  on: 'searchChat',
  match: (p) => chatSearchHit(p.keyword).campus,
  effects: [{ kind: 'flags', set: [F.knowsCampusHint] }],
}

/** —— 线索：雀得地图搜索 —— */
const mapPizza: Trigger = {
  id: 'act2-mapPizza',
  on: 'searchMap',
  match: (p) => p.query === 'pizza',
  effects: [{ kind: 'flags', set: [F.knowsCommunity] }],
}

const mapCommunity: Trigger = {
  id: 'act2-mapCommunity',
  on: 'searchMap',
  match: (p) => p.query === 'community',
  effects: [{ kind: 'flags', set: [F.knowsCommunity] }],
}

const mapCompany: Trigger = {
  id: 'act2-mapCompany',
  on: 'searchMap',
  match: (p) => p.query === 'company',
  effects: [{ kind: 'flags', set: [F.knowsCompany] }],
}

/** —— 线索：关键图片 —— */
const mediaCorridor: Trigger = {
  id: 'act2-mediaCorridor',
  on: 'mediaView',
  match: (p) => p.media === 'corridor',
  effects: [{ kind: 'flags', set: [F.knowsRoomNo] }],
}

const mediaGate: Trigger = {
  id: 'act2-mediaGate',
  on: 'mediaView',
  match: (p) => p.media === 'gate',
  effects: [{ kind: 'flags', set: [F.knowsCompany] }],
}

const mediaBadgeRight: Trigger = {
  id: 'act2-mediaBadgeRight',
  on: 'mediaView',
  match: (p) => p.media === 'badgeRight',
  effects: [{ kind: 'flags', set: [F.badgeRight] }],
}

export const act2Triggers: Trigger[] = [
  orderOld,
  askMoving,
  orderCorrect,
  reportRider,
  orderUnknown,
  viewMoments,
  searchMoved,
  searchPizza,
  searchCampus,
  mapPizza,
  mapCommunity,
  mapCompany,
  mediaCorridor,
  mediaGate,
  mediaBadgeRight,
]
