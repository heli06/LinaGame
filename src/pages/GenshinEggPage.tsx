import { useEffect, useState } from 'react'
import { usePhoneStore } from '../stores/phoneStore'
import { useStoryStore } from '../stores/storyStore'
import { F } from '../story/flags'
import { useRewardRetry } from '../utils/useRewardRetry'

const LINES = [
  '你点击安装原神，下载了大几十个G的客户端。',
  '提瓦特的星空缓缓亮起，风起地的一缕清风吹过脸颊。',
  '你逐渐沉浸在提瓦特的世界，似乎忘记了什么事情……',
]

export default function GenshinEggPage() {
  const [shown, setShown] = useState(0)
  useEffect(() => {
    if (shown >= LINES.length) return
    const id = setTimeout(() => setShown((n) => n + 1), 900)
    return () => clearTimeout(id)
  }, [shown])
  const done = shown >= LINES.length
  const back = () => {
    useStoryStore.getState().removeFlags([F.eggGenshin])
    usePhoneStore.getState().goHome()
  }
  const { run, busy, label } = useRewardRetry(back)

  return (
    <div className="relative flex min-h-[min(844px,100dvh)] w-[min(390px,100vw)] flex-col justify-center overflow-hidden rounded-none bg-[#0b1a2e] bg-gradient-to-b from-[#0b1a2e] via-[#102a44] to-[#0b1a2e] px-8 noise-bg md:min-h-[720px] md:rounded-[44px] md:border-[10px] md:border-[#1b1b1f] md:shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
      <div className="pointer-events-none absolute -left-16 top-8 h-56 w-56 rounded-full bg-amber-400/15 blur-3xl" />
      <div className="relative z-10">
        <h1 className="mb-10 animate-fadeUp text-center text-[28px] font-bold text-amber-200 drop-shadow">
          提瓦特之旅 🌟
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
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-amber-300/40 bg-amber-300/10 px-6 py-4 text-[16px] font-semibold text-amber-200 transition-all hover:bg-amber-300/20 active:scale-[0.98] disabled:opacity-60"
          >
            {label('尝试回溯时间……')}
          </button>
        </div>
      </div>
    </div>
  )
}
