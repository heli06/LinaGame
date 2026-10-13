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
        g('nailong', '人齐了吗？我的人物卡都车好了', 1),
        g('tutu', '就差莉娜了', 2),
        g('bobo', '@孤独的根号十三 你人呢，开团啦！', 2.5, true),
        g('nailong', '该不会睡过头了吧，哈哈', 3),
        g('dandan', '不可能！绝对不可能！莉娜从不鸽人，连迟到都没有过', 3.5),
        g('tutu', '@雷克萨 许许给她打个电话问问？', 4, true),
      ],
    },
  ],
}

/** 第一幕：私聊莉娜（仅回归前标记已联系，不直接更新群聊）。
 *  注意：莉娜回归(linaReturned)之后，这条不能再拦截 sendMsg，否则会吞掉
 *  act6 的 explain/startTest（dispatch 命中首个 trigger 即返回）。 */
const contactedByMsg: Trigger = {
  id: 'act1-msgLina',
  on: 'sendMsg',
  match: (p) => p.conv === 'lina',
  when: (flags) => !flags.includes(F.contactedLina) && !flags.includes(F.linaReturned),
  effects: [{ kind: 'flags', set: [F.contactedLina] }],
}

const contactedByCall: Trigger = {
  id: 'act1-callLina',
  on: 'callLina',
  when: (flags) => !flags.includes(F.contactedLina),
  effects: [{ kind: 'flags', set: [F.contactedLina] }],
}

/**
 * 玩家回到群里"说一声"联系结果后，群聊才更新：
 * 群友追问、我才是奶龙提出奶茶骑手探家妙计。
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

/** 群友猜测睡过头，我才是奶龙提出奶茶骑手探家妙计 */
function groupReaction(): PendingMsg[] {
  return [
    g('tutu', '新鲜了，莉娜竟然还会迟到', 2.5),
    g('nailong', '这可如何是好，这可如何是好啊', 3),
    g('dandan', '我的骰子已经饥渴难耐了', 3),
    g('nailong', '我有一计：淘了个宝给她下一单奶茶，让骑手替我们探个虚实', 4),
    g('bobo', '妙啊，你就是我的韩信 白起 周亚夫啊', 4.5),
    g('tutu', '@雷克萨 你有莉娜地址不，有的话你来下一单吧', 5, true),
  ]
}

export const act1Triggers: Trigger[] = [gameStart, openGroup, contactedByMsg, contactedByCall, reportContact]
