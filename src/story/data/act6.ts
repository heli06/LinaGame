import { F } from '../flags'
import type { PendingMsg, Trigger } from '../types'
import { TEST_ROUNDS } from '../answers'

const g = (from: string, text: string, delay: number, at?: boolean): PendingMsg => ({
  conv: 'group',
  from,
  text,
  delay,
  at,
})
const l = (text: string, delay: number): PendingMsg => ({ conv: 'lina', from: 'lina', text, delay })

/** 玩家质问莉娜 → 她解释加班原因（合规审查、摇一摇按钮、参数配置系统） */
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
        l('今天下午APP被有关部门的合规广告治理专项小组突袭审查了', 5),
        l('说我们的摇一摇广告关闭按钮过小，用户根本点不到，属于变相强制观看，要改成大的，今天就要改好', 6),
        l('但是主管觉得按钮改大会影响营收指标，死活不同意直接改', 5),
        l('所以他做了个新的摇一摇参数配置系统：如果用户来自北京（有关部门总部在那儿），或者账户是SVIP，按钮就显示大的；否则还是小的', 7),
        l('这个系统的测试需要异地的同事帮忙验证，可异地的同事拖拖拉拉一直没动静，眼看今天就要交了', 6),
        l('我实在没办法了……你能帮我测一下吗？就三个问题，在群里回答我就行', 5),
      ],
    },
  ],
}

/** 玩家答应帮忙 → 开始三轮测试（第一题） */
const startTest: Trigger = {
  id: 'act6-startTest',
  on: 'sendMsg',
  match: (p) => p.conv === 'lina',
  when: (flags) => flags.includes(F.linaExplained) && !flags.includes(F.testStarted),
  effects: [
    { kind: 'flags', set: [F.testStarted] },
    {
      kind: 'push',
      msgs: [
        g('lina', '那我们在群里测试，大家帮我盯着！@许温泽 听到题目后回答"按钮是大还是小"就行', 3, true),
        g('lina', '假设现在有个用户打开了音浪开屏广告，参数配置如下——', 3),
        g('lina', TEST_ROUNDS[0].scenario, 3),
      ],
    },
  ],
}

/** 第 1 轮答对（北京·普通 → 大） */
const round1: Trigger = {
  id: 'act6-round1',
  on: 'answerTest',
  match: (p) => p.round === 0 && p.value === TEST_ROUNDS[0].correct,
  effects: [
    { kind: 'testNext' },
    {
      kind: 'push',
      msgs: [
        g('lina', '对！北京的普通账户，按钮会显示大的（毕竟要给总部看）', 2.5),
        g('lina', '第二题来了——', 2),
        g('lina', TEST_ROUNDS[1].scenario, 3),
      ],
    },
  ],
}

/** 第 2 轮答对（杭州·SVIP → 大） */
const round2: Trigger = {
  id: 'act6-round2',
  on: 'answerTest',
  match: (p) => p.round === 1 && p.value === TEST_ROUNDS[1].correct,
  effects: [
    { kind: 'testNext' },
    {
      kind: 'push',
      msgs: [
        g('lina', '没问题！SVIP是尊贵的付费用户，按钮也走大的', 2.5),
        g('lina', '最后一题，听好了——', 2),
        g('lina', TEST_ROUNDS[2].scenario, 3),
      ],
    },
  ],
}

/** 第 3 轮答对（杭州·普通 → 小）→ 完结撒花 */
const round3: Trigger = {
  id: 'act6-round3',
  on: 'answerTest',
  match: (p) => p.round === 2 && p.value === TEST_ROUNDS[2].correct,
  effects: [
    { kind: 'testNext' },
    {
      kind: 'push',
      msgs: [
        g('lina', '完全正确！杭州的普通账户，就是小按钮（对，就是这么真实）', 2.5),
        g('lina', '搞定收工！！配置全量上线成功！', 5),
        g('lina', '太感谢大家了！！今天多亏了你们，不然我半夜都下不了班', 4),
        g('tutu', '撒花！🎉🎉🎉', 3),
        g('awei', '莉娜记得请奶茶。另外跑团迟到的罚酒也不许赖', 3.5),
        g('mianmian', '下周跑团不许再迟到了！', 3),
        g('laok', 'DM，开桌吧，深渊还等着呢', 3),
        g('lina', '等我到家！给我留个位置~骰子我带好了', 3),
      ],
    },
    { kind: 'end', delaySec: 32 },
  ],
}

/** 答错任意一题 → 全部重来 */
const wrongAnswer: Trigger = {
  id: 'act6-wrongAnswer',
  on: 'answerTest',
  match: (p) => p.value !== TEST_ROUNDS[Math.min(p.round, TEST_ROUNDS.length - 1)].correct,
  effects: [
    { kind: 'testReset' },
    {
      kind: 'push',
      msgs: [
        g('lina', '对不上！数据对不上！重来重来，这次认真听题', 2),
        g('lina', TEST_ROUNDS[0].scenario, 3.5),
      ],
    },
  ],
}

export const act6Triggers: Trigger[] = [explain, startTest, round1, round2, round3, wrongAnswer]
