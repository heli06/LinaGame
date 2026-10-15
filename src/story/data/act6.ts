import { F } from '../flags'
import type { PendingMsg, Trigger } from '../types'

const l = (text: string, delay: number): PendingMsg => ({ conv: 'lina', from: 'lina', text, delay })
/** 群聊消息（仅最终庆祝用） */
const g = (from: string, text: string, delay: number): PendingMsg => ({ conv: 'group', from, text, delay })

/**
 * 玩家质问莉娜 → 她解释加班原因（合规审查、摇一摇按钮、参数配置系统），
 * 并给出两个测试账号，约定在私聊里实测开屏按钮尺寸。
 */
const explain: Trigger = {
  id: 'act6-explain',
  on: 'sendMsg',
  match: (p) => p.conv === 'lina',
  when: (flags) => flags.includes(F.linaReturned) && !flags.includes(F.linaExplained),
  effects: [
    { kind: 'flags', set: [F.linaExplained] },
    {
      kind: 'push',
      msgs: [
        l('呜呜呜真倒霉', 3),
        l('今天下午接到主管电话，APP被北京的有关部门合规审查，说我们的开屏广告关闭按钮太小，用户根本点不到，属于变相强制观看，今天必须改成大的', 5),
        l('主管觉得真改了会影响营收指标，就要求我突击做一个"开屏广告参数配置系统"', 6),
        l('给来自北京的用户展示大按钮，这样就能把北京那边的检查给糊弄过去了', 8),
        l('SVIP的用户也显示大按钮，都是金主不好得罪啊', 9),
        l('对了你不是就在北京吗！帮我测一下，测完我就能下班了！', 10),
        l('1358024679，这个是普通账户', 11),
        l('1867253904，这个是VIP账户', 12),
        l('密码都是123456', 13),
        l('音浪APP首页右上角，点头像，就能添加和切换账号了', 14),
        l('你先准备好，等下我让你切账号你就切，帮我看看跳过按钮的显示是否符合预期', 15),
        l('只要返回桌面重进APP，就可以看到开屏广告了', 16),
      ],
    },
  ],
}

/** 玩家答应帮忙 → 开始测试（第 0 题：普通账户，配置仍关着 → 小按钮） */
const startTest: Trigger = {
  id: 'act6-test-start',
  on: 'sendMsg',
  match: (p) => p.conv === 'lina',
  when: (flags) => flags.includes(F.linaExplained) && !flags.includes(F.testStarted),
  effects: [
    { kind: 'markTest' },
    { kind: 'flags', set: [F.testStarted], unset: [F.skipBig] },
    { kind: 'testReset' },
    {
      kind: 'push',
      msgs: [
        l('好，第一步：你切到柠檬气泡那个号，退出音浪重进，看看"跳过"按钮是不是变大了？', 3),
      ],
    },
  ],
}

/** 每轮正确后的"标准答案"：size0..4 依次为 小、大、大、小、大 */
const EXPECTED: ('big' | 'small')[] = ['small', 'big', 'big', 'small', 'big']

/** 第 0 轮答对（普通·配置关 → 小）：莉娜修复配置，下一轮变大 */
const size0: Trigger = {
  id: 'act6-test-0',
  on: 'answerSize',
  match: (p) => p.step === 0 && p.value === 'small',
  when: (flags) => flags.includes(F.testStarted),
  effects: [
    { kind: 'testNext' },
    {
      kind: 'push',
      msgs: [
        l('卧槽怎么还有问题，你等下', 2),
        l('……行，我这边把配置重新打开了', 4),
        l('好了，再看看，还是切"柠檬气泡"退出重进，这次"跳过"按钮是不是变大了？', 5),
      ],
    },
    { kind: 'flags', set: [F.skipBig] },
  ],
}

/** 第 1 轮答对（普通·配置开 → 大）：切到 VIP 账户继续 */
const size1: Trigger = {
  id: 'act6-test-1',
  on: 'answerSize',
  match: (p) => p.step === 1 && p.value === 'big',
  when: (flags) => flags.includes(F.testStarted),
  effects: [
    { kind: 'testNext' },
    {
      kind: 'push',
      msgs: [
        l('对，这次正常了！', 2),
        l('第二步：你切到星空漫步者那个号，退出重进看看', 3),
        l('现在是大按钮还是小按钮？', 4),
      ],
    },
    { kind: 'flags', set: [F.skipBig] },
  ],
}

/** 第 2 轮答对（VIP·配置开 → 大）：莉娜把配置关掉再测 */
const size2: Trigger = {
  id: 'act6-test-2',
  on: 'answerSize',
  match: (p) => p.step === 2 && p.value === 'big',
  when: (flags) => flags.includes(F.testStarted),
  effects: [
    { kind: 'testNext' },
    {
      kind: 'push',
      msgs: [
        l('这次也是大按钮，那就没问题。', 2),
        l('等等，我再把配置关掉试试~', 3),
        l('你再退出重进看看，现在的"跳过"按钮是大是小？', 4),
      ],
    },
    { kind: 'flags', set: [], unset: [F.skipBig] },
  ],
}

/** 第 3 轮答对（配置关 → 小）：重开配置，切到 SVIP 账户 */
const size3: Trigger = {
  id: 'act6-test-3',
  on: 'answerSize',
  match: (p) => p.step === 3 && p.value === 'small',
  when: (flags) => flags.includes(F.testStarted),
  effects: [
    { kind: 'testNext' },
    {
      kind: 'push',
      msgs: [
        l('这就对了！', 2),
        l('那我重开配置，你切到SVIP账户，退出重进试试', 3),
        l('这次"跳过"按钮是大是小？', 4),
      ],
    },
    { kind: 'flags', set: [F.skipBig] },
  ],
}

/** 第 4 轮答对（SVIP·配置开 → 大）→ 完结撒花 */
const size4: Trigger = {
  id: 'act6-test-4',
  on: 'answerSize',
  match: (p) => p.step === 4 && p.value === 'big',
  when: (flags) => flags.includes(F.testStarted),
  effects: [
    { kind: 'testNext' },
    {
      kind: 'push',
      msgs: [
        l('对！SVIP也是大的，全都对上了！', 2),
        l('终于测完了，感谢感谢，我给主管说一下，马上下班收工！', 3),
        g('lina', '不好意思各位，我临时加了个班，已经完事了，各位再多等我一下下', 4),
        g('tutu', '路上小心呀', 5),
        g('nailong', '终于等到莉娜了，当浮一大白', 6),
        g('dandan', '咱家说了咱家不怕等，不怕！', 7),
        g('bobo', '恭喜DM可以开团了！', 8),
      ],
    },
    { kind: 'flags', set: [F.testDone] },
  ],
}

/** 群聊庆祝消息刷完后，玩家主动选"要上厕所的赶紧去…"，3 秒后进最终结局 */
const toiletGo: Trigger = {
  id: 'act6-toilet-go',
  on: 'toilet',
  when: (flags) => flags.includes(F.testDone),
  effects: [{ kind: 'end', delaySec: 3 }],
}

/** 答错任意一轮 → 坏结局（回退到测试最开始） */
const wrong: Trigger = {
  id: 'act6-test-wrong',
  on: 'answerSize',
  match: (p) => p.step < EXPECTED.length && p.value !== EXPECTED[p.step],
  when: (flags) => flags.includes(F.testStarted),
  effects: [{ kind: 'flags', set: [F.testFailed] }],
}

export const act6Triggers: Trigger[] = [explain, startTest, size0, size1, size2, size3, size4, toiletGo, wrong]
