import { useEffect, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { useStoryStore } from '../stores/storyStore'
import { useChatStore } from '../stores/chatStore'
import { usePhoneStore } from '../stores/phoneStore'
import { useUiStore } from '../stores/uiStore'
import { useRewardRetry } from '../utils/useRewardRetry'

const LINES = [
  '兔兔按你给的地址跑了一趟，却扑了个空',
  '她悻悻而归，跑团群里一片沉默。',
  '当晚的跑团，在莉娜缺席的情况下勉强开场。',
  '由于队伍里少了一人，当晚的BOSS战进行得格外艰难……',
  '最后很遗憾，全队在BOSS战团灭。',
  '大家度过了一个，并不是那么愉快的夜晚。',
]

export default function BadEndPage() {
  const [shown, setShown] = useState(0)
  const rewind = useStoryStore((s) => s.rewindWrongCampus)
  useEffect(() => {
    if (shown >= LINES.length) return
    const id = setTimeout(() => setShown((n) => n + 1), 900)
    return () => clearTimeout(id)
  }, [shown])
  const done = shown >= LINES.length

  const retry = () => {
    // 回退前删掉这次错误选项产生的聊天记录（玩家发的错误园区消息 + 兔兔失败回复）
    const story = useStoryStore.getState()
    const chat = useChatStore.getState()
    const tutuMsgs = chat.msgs.filter((m) => m.conv === 'tutu')
    // wrongRewindIndex 包含玩家刚发的错误消息，故需 -1 才能让玩家消息也一并删除
    const keep = Math.max(0, (story.wrongRewindIndex ?? tutuMsgs.length) - 1)
    chat.removeMsgs(tutuMsgs.slice(keep).map((m) => m.id))
    rewind()
    usePhoneStore.getState().openApp('wechat')
    useUiStore.getState().set({ wechatView: 'chat', wechatConv: 'tutu' })
  }
  const { run, busy, label } = useRewardRetry(retry)

  return (
    <div className="relative flex min-h-[min(844px,100dvh)] w-[min(390px,100vw)] flex-col justify-center overflow-hidden rounded-none bg-[#1c1414] bg-gradient-to-b from-[#1c1414] via-[#241a1a] to-[#2c1f1f] px-8 noise-bg md:min-h-[720px] md:rounded-[44px] md:border-[10px] md:border-[#1b1b1f] md:shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
      <div className="pointer-events-none absolute -left-16 top-8 h-56 w-56 rounded-full bg-rose-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-12 bottom-24 h-48 w-48 rounded-full bg-amber-400/10 blur-3xl" />

      <div className="relative z-10">
        <h1 className="mb-10 animate-fadeUp text-center text-[34px] font-bold text-rose-200 drop-shadow">
          昏暗的夜晚 🌑
        </h1>
        <div className="min-h-[260px] space-y-3.5 text-[15px] leading-6 text-white/85">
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
            <RotateCcw size={18} /> {label('尝试回溯时间……')}
          </button>
        </div>
      </div>
    </div>
  )
}
