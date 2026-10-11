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
        l('呜呜呜是我，别提了', 3),
        l('今天下午APP被合规审查，说我们的摇一摇关闭按钮太小，用户根本点不到，属于变相强制观看，今天必须改成大的', 5),
        l('主管死活不同意直接改，就做了个"摇一摇参数配置系统"：配置开着，按钮就大；配置关了，就还是小的', 6),
        l('结果上线前配置被人误关了，现在所有人看到的都是小按钮，连北京总部的用户都在投诉', 5),
        l('（你不是在Beijing吗！）我手上有俩测试账号——"柠檬气泡"（手机1358024679，普通账户）和"星空漫步者"（手机1867253904，VIP账户），密码都是123456', 6),
        l('你在音浪里用"添加账号"登上去，帮我对一下实际按钮大小，咱们私聊里对就行，不用在群里', 4),
        l('你先准备好，等下我让你切账号你就切，退出音浪重进看开屏广告的"跳过"就行', 3),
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
        l('好，第一步：你切到"柠檬气泡"（普通账户），退出音浪重进，看看"跳过"按钮是不是变大了？', 3),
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
        l('卧槽怎么还有问题，你等下', 2.5),
        l('……行，我这边把配置重新打开了', 4),
        l('好了，再看看——还是切"柠檬气泡"退出重进，这次"跳过"按钮是不是变大了？', 3),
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
        l('对，这次正常了！', 2.5),
        l('第二步：你切到"星空漫步者"（VIP账户），退出重进看看——', 3),
        l('现在是大按钮还是小按钮？', 2),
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
        l('VIP也是大的，没问题。', 2.5),
        l('等等，我再帮你把配置关掉试试——', 3),
        l('你再退出重进看看，现在的"跳过"按钮是大是小？', 2),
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
        l('这就对了！', 2.5),
        l('那我重开配置，你切到SVIP账户——你自己的"许温泽"就是SVIP——退出重进试试', 3),
        l('这次"跳过"按钮是大是小？', 2),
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
        l('对！SVIP也是大的，全都对上了！', 2.5),
        l('终于测完了，感谢感谢，我给主管说一下，马上下班手工！', 4),
        g('lina', '配置全量上线成功！大家帮忙测的都记下了，我去下班了~', 4),
        g('tutu', '撒花！🎉🎉🎉', 3),
        g('nailong', '莉娜记得请奶茶。跑团迟到的罚酒也不许赖', 3.5),
        g('dandan', '下周跑团不许再迟到！', 3),
        g('bobo', 'DM，开桌吧，深渊还等着呢', 3),
      ],
    },
    { kind: 'end', delaySec: 30 },
  ],
}

/** 答错任意一轮 → 坏结局（回退到测试最开始） */
const wrong: Trigger = {
  id: 'act6-test-wrong',
  on: 'answerSize',
  match: (p) => p.step < EXPECTED.length && p.value !== EXPECTED[p.step],
  when: (flags) => flags.includes(F.testStarted),
  effects: [{ kind: 'flags', set: [F.testFailed] }],
}

export const act6Triggers: Trigger[] = [explain, startTest, size0, size1, size2, size3, size4, wrong]
