import { F } from '../flags'
import type { PendingMsg, Trigger } from '../types'
import { checkCampusAnswer } from '../answers'

const t = (text: string, delay: number): PendingMsg => ({ conv: 'tutu', from: 'tutu', text, delay })

/** 玩家把正确园区地址发给兔兔（预设或手输均可，需含"云栖"） */
const sendCampus: Trigger = {
  id: 'act3-sendCampus',
  on: 'sendMsg',
  match: (p) => p.conv === 'tutu' && checkCampusAnswer(p.text),
  when: (flags) => flags.includes(F.tutuVolunteers) && !flags.includes(F.sentCampusToTutu),
  effects: [
    { kind: 'flags', set: [F.sentCampusToTutu, F.knowsCampus] },
    {
      kind: 'push',
      msgs: [
        t('收到！我这就打车过去，等我消息~', 3),
        t('到园区门口了，但是进不去啊[捂脸]，在外面什么也看不到', 4),
        t('之前莉娜邀请过我参加音浪的公众开放日活动，那次是凭访客申请短信入园的', 6),
        t('但那短信早就过期了，现在进不去', 7),
        {
          conv: 'tutu',
          from: 'tutu',
          type: 'link',
          delay: 7.5,
          link: {
            title: '音浪科技生活号 · 访问申请',
            desc: '当时就是在这个公众号里申请的，你帮我研究研究',
            target: 'official',
          },
        },
        t('DM你有没有办法给我弄个访客申请呀？', 8),
      ],
    },
    { kind: 'flags', set: [F.tutuAtGate, F.officialLinked] },
  ],
}

/** 发了错误的园区给兔兔：兔兔白跑一趟，导向坏结局 */
const sendCampusWrong: Trigger = {
  id: 'act3-sendCampusWrong',
  on: 'sendMsg',
  match: (p) => p.conv === 'tutu' && /北山|城西/.test(p.text),
  when: (flags) => flags.includes(F.tutuVolunteers) && !flags.includes(F.sentCampusToTutu),
  effects: [
    { kind: 'markWrong' },
    {
      kind: 'push',
      msgs: [
        t('收到！我这就出发去你说的那个园区！', 2),
        t('你确定是这里吗[捂脸]我找不到莉娜的工位啊', 4),
        t('跑了一圈都没找着人，我先撤了，今晚这跑团还能开吗[叹气]', 4.5),
      ],
    },
    { kind: 'badEnd', delaySec: 15 },
  ],
}

/** 发了别的内容给兔兔：提示还不知道园区 */
const tutuDontKnow: Trigger = {
  id: 'act3-tutuHint',
  on: 'sendMsg',
  match: (p) => p.conv === 'tutu' && !checkCampusAnswer(p.text),
  when: (flags) => flags.includes(F.tutuVolunteers) && !flags.includes(F.sentCampusToTutu),
  effects: [
    {
      kind: 'push',
      msgs: [
        t('所以她到底在哪个园区呀？我就记得她提过工位从旧园区搬到了新园区……', 3),
      ],
    },
  ],
}

export const act3Triggers: Trigger[] = [sendCampus, sendCampusWrong, tutuDontKnow]
