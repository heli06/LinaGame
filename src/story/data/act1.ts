import { F } from '../flags'
import type { PendingMsg, Trigger } from '../types'

const g = (from: string, text: string, delay: number, at?: boolean): PendingMsg => ({
  conv: 'group',
  from,
  text,
  delay,
  at,
})
const sys = (text: string, delay: number): PendingMsg => ({
  conv: 'group',
  from: 'system',
  text,
  delay,
  type: 'system',
})

/** 开局：游戏启动（红点、官方短信） */
const gameStart: Trigger = {
  id: 'gameStart',
  on: 'gameStart',
  effects: [
    { kind: 'badge', conv: 'group' },
    { kind: 'sms', from: '10086', text: '【微鸟安全】今晚流量包已到账 5GB，深夜追剧查案两相宜~', delay: 240 },
  ],
}

/** 第一幕：点开置顶群聊，消息开始刷新 */
const openGroup: Trigger = {
  id: 'act1-openGroup',
  on: 'openConv',
  match: (p) => p.conv === 'group',
  when: (flags) => !flags.includes(F.groupOpened),
  effects: [
    { kind: 'flags', set: [F.groupOpened] },
    {
      kind: 'push',
      msgs: [
        sys('周六 19:55 · 跑团开桌时间', 0),
        g('awei', '人齐了吗？我的人物卡都摆好了', 3),
        g('mianmian', 'DM在吗？克苏鲁的深渊正在召唤我们', 3.5),
        g('tutu', '就差莉娜了，她平时可是最早的一个', 3),
        g('laok', '@莉娜 人呢，开桌啦', 2.5, true),
        g('awei', '该不会睡过头了吧，哈哈', 3),
        g('mianmian', '不对啊，莉娜从来不鸽的，连迟到都没有过', 3.5),
        g('tutu', '@许温泽 DM你给她打个电话问问？', 3, true),
        g('laok', '或者私聊也行，她手机肯定在旁边', 2),
      ],
    },
  ],
}

/** 第一幕：私聊莉娜 / 打语音电话，都没人接（仅标记已联系，不直接更新群聊） */
const contactedByMsg: Trigger = {
  id: 'act1-msgLina',
  on: 'sendMsg',
  match: (p) => p.conv === 'lina',
  when: (flags) => !flags.includes(F.contactedLina),
  effects: [
    { kind: 'flags', set: [F.contactedLina] },
    {
      kind: 'push',
      msgs: [
        { conv: 'lina', from: 'system', type: 'system', text: '消息已发出，但对方一直没有回复', delay: 3 },
      ],
    },
  ],
}

const contactedByCall: Trigger = {
  id: 'act1-callLina',
  on: 'callLina',
  when: (flags) => !flags.includes(F.contactedLina),
  effects: [
    { kind: 'flags', set: [F.contactedLina] },
    {
      kind: 'push',
      msgs: [
        { conv: 'lina', from: 'system', type: 'system', text: '对方暂时无法接听，已响铃 12 秒', delay: 2 },
      ],
    },
  ],
}

/**
 * 玩家回到群里"说一声"联系结果后，群聊才更新：
 * 群友追问、阿伟提出奶茶骑手探家妙计。
 */
const reportContact: Trigger = {
  id: 'act1-reportContact',
  on: 'sendMsg',
  match: (p) =>
    p.conv === 'group' &&
    /莉娜/.test(p.text ?? '') &&
    /(没回|没人|没接|不回|联系)/.test(p.text ?? ''),
  when: (flags) => flags.includes(F.contactedLina) && !flags.includes(F.orderSuggested),
  effects: [
    { kind: 'flags', set: [F.orderSuggested] },
    { kind: 'push', msgs: groupReaction() },
  ],
}

/** 群友猜测睡过头，阿伟提出奶茶骑手探家妙计 */
function groupReaction(): PendingMsg[] {
  return [
    g('tutu', 'DM，联系上莉娜了吗？', 8),
    g('awei', '电话都没人接，该不会真睡过头了吧', 3),
    g('mianmian', '要不……我们用点土办法？', 3),
    g('awei', '我有个主意：淘宝闪购给她下一单奶茶，让骑手帮我们看看人在不在家', 4),
    g('tutu', '妙啊，骑手就是当代福尔摩斯', 3),
    g('laok', '地址就用淘了个宝地址簿里她那个默认地址，上次给她寄桌游存的那个', 3),
    g('mianmian', '快去试试，她家要真没人，那事情就不简单了', 3),
  ]
}

export const act1Triggers: Trigger[] = [gameStart, openGroup, contactedByMsg, contactedByCall, reportContact]
