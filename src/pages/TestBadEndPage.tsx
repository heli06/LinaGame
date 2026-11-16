import { useEffect, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { useStoryStore } from '../stores/storyStore'
import { useChatStore } from '../stores/chatStore'
import { usePhoneStore } from '../stores/phoneStore'
import { useUiStore } from '../stores/uiStore'
import { dispatch } from '../story/engine'
import { F } from '../story/flags'
import { useRewardRetry } from '../utils/useRewardRetry'

const LINES = [
  '由于你的观察错误，莉娜又忙了好久。',
  '等她终于忙完，下班时已经是深夜。',
  '看来这次跑团，要泡汤了。',
]

export default function TestBadEndPage() {
  const [shown, setShown] = useState(0)
  useEffect(() => {
    if (shown >= LINES.length) return
    const id = setTimeout(() => setShown((n) => n + 1), 1000)
    return () => clearTimeout(id)
  }, [shown])
  const done = shown >= LINES.length

  const retry = () => {
    const story = useStoryStore.getState()
    const chat = useChatStore.getState()
    const linaMsgs = chat.msgs.filter((m) => m.conv === 'lina')
    const idx = story.testRewindIndex ?? linaMsgs.length
    // 清掉测试期间产生的莉娜会话记录（含玩家回复），回到测试最开始
    chat.removeMsgs(linaMsgs.slice(idx).map((m) => m.id))
    useStoryStore.setState({
      flags: story.flags.filter((f) => f !== F.testFailed && f !== F.skipBig && f !== F.testStarted),
      fired: story.fired.filter((id) => !id.startsWith('act6-test')),
      testRound: 0,
      testRewindIndex: null,
      queue: story.queue.filter((m) => m.conv !== 'lina'),
    })
    // 重放第一步提问，重新进入测试
    dispatch({ type: 'sendMsg', payload: { conv: 'lina', text: '行吧，怎么测？我配合你' } })
    usePhoneStore.getState().openApp('wechat')
    useUiStore.getState().set({ wechatView: 'chat', wechatConv: 'lina' })
  }
  const { run, busy, label } = useRewardRetry(retry)

  return (
    <div className="relative flex min-h-[min(844px,100dvh)] w-[min(390px,100vw)] flex-col justify-center overflow-hidden rounded-none bg-[#1c1414] bg-gradient-to-b from-[#1c1414] via-[#241a1a] to-[#2c1f1f] px-8 noise-bg md:min-h-[720px] md:rounded-[44px] md:border-[10px] md:border-[#1b1b1f] md:shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
      <div className="pointer-events-none absolute -left-16 top-8 h-56 w-56 rounded-full bg-rose-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-12 bottom-24 h-48 w-48 rounded-full bg-amber-400/10 blur-3xl" />

      <div className="relative z-10">
        <h1 className="mb-10 animate-fadeUp text-center text-[34px] font-bold text-rose-200 drop-shadow">
          深夜的工位 🌃
        </h1>
        <div className="min-h-[200px] space-y-3.5 text-[15px] leading-6 text-white/85">
          {LINES.slice(0, shown).map((p, i) => (
            <p key={i} className="animate-fadeUp">
              {p}
            </p>
          ))}
        </div>
        <div className={`mt-10 transition-opacity duration-700 ${done ? 'opacity-100' : 'opacity-0'}`}>
          <button
            onClick={run}
            disabled={busy}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-rose-300/40 bg-rose-300/10 px-6 py-4 text-[16px] font-semibold text-rose-200 transition-all hover:bg-rose-300/20 active:scale-[0.98] disabled:opacity-60"
          >
            <RotateCcw size={18} /> {label('回到测试开始的时候……')}
          </button>
        </div>
      </div>
    </div>
  )
}
