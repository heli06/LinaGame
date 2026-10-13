import { useStoryStore } from '../stores/storyStore'
import { useChatStore } from '../stores/chatStore'
import { usePhoneStore } from '../stores/phoneStore'
import { useProfileStore } from '../stores/profileStore'
import type { Effect, PlayerAction } from './types'
import { triggers } from './triggers'
import { CONV_APP } from './flags'
import { senderName } from './characters'

/** 玩家发送消息：先入会话，再上报动作给剧情引擎 */
export function playerSend(conv: string, text: string) {
  useChatStore.getState().send(conv, text)
  dispatch({ type: 'sendMsg', payload: { conv, text } })
}

/**
 * 剧情引擎：消费玩家动作 → 匹配触发器 → 执行效果。
 * 触发器默认 once：fired 列表持久化，防止存档恢复后重复触发。
 */
export function dispatch(action: PlayerAction) {
  const { fired, flags, markFired } = useStoryStore.getState()
  for (const t of triggers) {
    if (t.on !== action.type) continue
    if (fired.includes(t.id)) continue
    if (t.match && !t.match(action.payload)) continue
    if (t.when && !t.when(flags)) continue
    markFired(t.id)
    const effs = typeof t.effects === 'function' ? t.effects(action.payload) : t.effects
    runEffects(effs)
    return
  }
}

export function runEffects(effects: Effect[]) {
  const story = useStoryStore.getState()
  const chat = useChatStore.getState()
  const phone = usePhoneStore.getState()
  const profile = useProfileStore.getState()

  for (const e of effects) {
    switch (e.kind) {
      case 'flags':
        story.addFlags(e.set)
        if (e.unset?.length) story.removeFlags(e.unset)
        break
      case 'push':
        story.schedule(e.msgs)
        break
      case 'sms':
        story.scheduleSms(e.from, e.text, e.delay, e.flag, e.orderId)
        break
      case 'install':
        phone.install(e.app)
        break
      case 'banner':
        phone.setBanner({ title: e.title, body: e.body, app: 'wechat' })
        break
      case 'toast':
        phone.showToast(e.text)
        break
      case 'feedback':
        if (!e.when || useStoryStore.getState().flags.includes(e.when)) {
          useProfileStore.getState().pushFeedback('bot', e.text)
        }
        break
      case 'badge':
        phone.bump(e.conv)
        break
      case 'testNext':
        story.setTestRound(useStoryStore.getState().testRound + 1)
        break
      case 'testReset':
        story.setTestRound(0)
        break
      case 'end':
        if (e.delaySec) {
          setTimeout(() => useStoryStore.getState().addFlags(['gameEnded']), e.delaySec! * 1000)
        } else {
          story.addFlags(['gameEnded'])
        }
        break
      case 'badEnd':
        if (e.delaySec) {
          setTimeout(() => useStoryStore.getState().addFlags(['badEnded']), e.delaySec! * 1000)
        } else {
          story.addFlags(['badEnded'])
        }
        break
      case 'markWrong':
        useStoryStore.getState().markWrongRewind(
          useChatStore.getState().msgs.filter((m) => m.conv === 'tutu').length,
        )
        break
      case 'markTest':
        useStoryStore.setState({
          testRewindIndex: useChatStore.getState().msgs.filter((m) => m.conv === 'lina').length,
        })
        break
    }
  }
  void chat
  void profile
}

/** 消息送达后统一入口：写入会话 + 红点 + 通知横幅 */
export function deliver() {
  const story = useStoryStore.getState()
  const { chat, sms } = story.tick()
  const phone = usePhoneStore.getState()
  for (const m of chat) {
    useChatStore.getState().append([m])
    phone.bump(m.conv)
    const body = m.type === 'image' ? '[图片]' : m.type === 'link' ? `[链接] ${m.link?.title ?? ''}` : m.text ?? ''
    phone.setBanner({ title: senderName(m.conv, m.from), body, app: CONV_APP[m.conv] ?? 'wechat', conv: m.conv })
  }
  for (const s of sms) {
    const d = new Date()
    const time = `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`
    useChatStore.getState().append([
      {
        id: s.id,
        conv: s.from,
        from: s.from,
        type: 'text',
        text: s.text,
        time,
        ...(s.orderId ? { orderId: s.orderId } : {}),
      },
    ])
    phone.bump(s.from)
    phone.setBanner({ title: '短信', body: s.text, app: 'sms' })
    if (s.flag) story.addFlags([s.flag])
    // 该订单的骑手短信送达时，才把对应订单精确置为完成
    if (s.orderId) useProfileStore.getState().finishOrder(s.orderId)
  }
}
