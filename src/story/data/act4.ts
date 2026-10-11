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
        t('园区好大……我在一楼挨个工位找', 20),
        t('等等，靠窗那个工位，桌上有一整排骰子，肯定是她！', 8),
      ],
    },
    {
      kind: 'push',
      msgs: [
        g('tutu', '找到了找到了！！@许温泽 快看！', 18),
        { conv: 'group', from: 'tutu', type: 'image', media: 'desk', text: '', delay: 1 },
        g('tutu', '她真的在工位加班，旁边还站着一个领导模样的人盯着她[窒息]', 4),
        g('nailong', '好家伙，原来是工伤现场', 4),
        g('dandan', '怪不得不回消息，手机估计被盯得死死的', 4),
        g('bobo', '那现在怎么办？直接打电话过去，被领导看到就完蛋了', 4),
        g('tutu', '要不……用魔法打败魔法？', 3),
        g('nailong', '她是做客户端的吧，我们在音浪APP里发起一个用户投诉，系统没准会自动派单到她手上', 5),
        g('dandan', '可是音浪APP我们手机上都没有啊', 3),
        g('tutu', '去应用商店下一个不就完了！', 2),
        g('bobo', '快去快去，@许温泽 就靠你了', 2),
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
      msgs: [t('访客申请搞定了吗？可别填错我的手机号呀', 3)],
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
