import { F } from './flags'
import type { PlayerAction } from './types'

export interface Preset {
  text: string
  /** 点击发送后额外上报的剧情动作（不填则仅当普通消息发送） */
  action?: PlayerAction
}

const has = (flags: string[], f: string) => flags.includes(f)

/** 各会话在不同剧情阶段的预设快捷回复（点击即发送） */
export function getPresets(conv: string, flags: string[], testRound = 0): Preset[] {
  // —— 私聊莉娜 ——
  if (conv === 'lina') {
    if (!has(flags, F.contactedLina) && !has(flags, F.linaReturned)) {
      return [{ text: '莉娜？跑团马上开始了' }, { text: '在吗？看到回一下' }]
    }
    if (has(flags, F.linaReturned) && !has(flags, F.linaExplained)) {
      return [{ text: '终于联系上你了，不容易呀' }]
    }
    if (has(flags, F.linaExplained) && !has(flags, F.testStarted)) {
      return [{ text: '行吧，怎么测？我配合你' }]
    }
    // 开屏按钮尺寸测试进行中：以底部快捷回复（而非内联按钮）给出两个选项，
    // 用 testRound 作为答题步数，循环/重进都会随 flags 持久保留。
    if (has(flags, F.testStarted) && !has(flags, F.testFailed) && testRound < 5) {
      return [
        { text: '是大按钮', action: { type: 'answerSize', payload: { step: testRound, value: 'big' } } },
        { text: '是小按钮', action: { type: 'answerSize', payload: { step: testRound, value: 'small' } } },
      ]
    }
    return []
  }

  // —— 群聊 ——
  if (conv === 'group') {
    // 最终测试完成、群聊庆祝消息刷完后，引导玩家主动喊话再进结局
    if (has(flags, F.testDone)) {
      return [
        {
          text: '要上厕所的赶紧去，等下我们要加速了！',
          action: { type: 'toilet', payload: {} },
        },
      ]
    }
    if (has(flags, F.contactedLina) && !has(flags, F.orderSuggested)) {
      return [{ text: '尝试联系了，莉娜都没回' }]
    }
    if (has(flags, F.orderOldDone) && !has(flags, F.askedGroupMoving) && has(flags, F.riderReported)) {
      return [
        {
          text: "骑手说屋子是空的？",
          action: { type: 'askMoving' },
        },
      ]
    }
    if (has(flags, F.orderNewDone) && !has(flags, F.act2Reported) && has(flags, F.riderReportedNew)) {
      return [
        {
          text: '骑手说莉娜家里没人',
          action: { type: 'reportRider' },
        },
      ]
    }
    return []
  }

  // —— 私聊兔兔 ——
  if (conv === 'tutu') {
    if (has(flags, F.tutuVolunteers) && !has(flags, F.sentCampusToTutu)) {
      return [
        { text: '你去音浪的北山园区看看？' },
        { text: '你去音浪的城西园区看看？' },
        { text: '你去音浪的云栖园区看看？' },
      ]
    }
    return []
  }

  return []
}
