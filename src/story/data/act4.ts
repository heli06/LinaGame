import { F } from '../flags'
import type { PendingMsg, Trigger } from '../types'

const t = (text: string, delay: number): PendingMsg => ({ conv: 'tutu', from: 'tutu', text, delay })
const g = (from: string, text: string, delay: number): PendingMsg => ({ conv: 'group', from, text, delay })

/** 玩家把访客申请发给兔兔（预设发送） */
const visitorApply: Trigger = {
  id: 'act4-visitorApply',
  on: 'visitorApply',
  when: (flags) => flags.includes(F.loggedIn) && flags.includes(F.tutuAtGate) && !flags.includes(F.visitorSent),
  effects: [
    { kind: 'flags', set: [F.visitorSent] },
    {
      kind: 'push',
      msgs: [
        t('收到访客短信了！我进去了啊！', 3),
        t('园区好大……不过看她朋友圈，她工位在一楼，那应该不难找', 5),
        t('等等，那个大玩偶，旁边那个窗户！', 8),
        t('照片我发群里了，看看是不是！', 9),
      ],
    },
    {
      kind: 'push',
      msgs: [
        g('tutu', '找到了找到了！！@许温泽 快看！', 18),
        { conv: 'group', from: 'tutu', type: 'image', media: 'desk', text: '', delay: 1 },
        g('tutu', '她真的在工位加班，旁边还站着一个领导模样的人盯着她干活[窒息]', 4),
        g('dandan', '怪不得不回消息，被领导盯着可能不太好看手机', 4),
        g('bobo', '那现在怎么办？', 4),
        g('nailong', '不如在音浪APP里发起一个用户投诉，留一个联系方式', 5),
        g('nailong', '系统把单子派到她手上，她就有理由看手机回我们消息了', 5),
        g('bobo', '不愧是奶龙，想出这种毒计', 4),
        g('dandan', '可是音浪APP我们手机上都没有啊', 3),
        g('tutu', '去应用商店下一个不就完了！', 2),
        g('bobo', '我手机存储满了，@许温泽 就靠你了', 2),
      ],
    },
    { kind: 'flags', set: [F.tutuFound, F.complaintPlanned] },
  ],
}

/** 访客表单填写有误（手机号不是兔兔的等），兔兔发消息催促 */
const visitorWrong: Trigger = {
  id: 'act4-visitorWrong',
  on: 'visitorWrong',
  when: (flags) => flags.includes(F.tutuAtGate) && !flags.includes(F.visitorSent),
  effects: [
    {
      kind: 'push',
      msgs: [t('访客申请搞定了吗？在大门口站太久保安都要赶我了', 3)],
    },
  ],
}

/** 访谈文章被阅读（工牌左半线索） */
const readInterview: Trigger = {
  id: 'act4-readInterview',
  on: 'articleRead',
  match: (p) => p.id === 'interview',
  effects: [{ kind: 'flags', set: [F.readInterview] }],
}

/** 无理数密码文章被阅读 */
const readIrrational: Trigger = {
  id: 'act4-readIrrational',
  on: 'articleRead',
  match: (p) => p.id === 'irrational',
  effects: [{ kind: 'flags', set: [F.readIrrational] }],
}

/** 访谈配图放大查看（工牌左半 1037） */
const mediaInterview: Trigger = {
  id: 'act4-mediaInterview',
  on: 'mediaView',
  match: (p) => p.media === 'interviewDesk',
  effects: [{ kind: 'flags', set: [F.badgeLeft, F.readInterview] }],
}

export const act4Triggers: Trigger[] = [visitorApply, visitorWrong, readInterview, readIrrational, mediaInterview]
