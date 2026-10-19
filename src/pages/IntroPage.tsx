import { useEffect, useState } from 'react'
import { Search } from 'lucide-react'
import { useStoryStore } from '../stores/storyStore'

const PARAGRAPHS = [
  '你是许温泽，是一个微鸟桌游群的群主。',
  '群里都是读研时打桌游认识的朋友，如今大家都工作三四年了。',
  '这个周末，大家约好来一场久违的线上跑团，你当DM。',
  '跑团时间约在晚上八点。可是有个名叫莉娜的群友，到点了都没有出现。',
  '莉娜平时很守时，从来不会轻易放鸽子。',
  '心里隐约有些不安的你，决定开始调查莉娜的动向……',
]

export default function IntroPage() {
  const start = useStoryStore((s) => s.start)
  const [shown, setShown] = useState(0)

  useEffect(() => {
    if (shown >= PARAGRAPHS.length) return
    const id = setTimeout(() => setShown((n) => n + 1), 700)
    return () => clearTimeout(id)
  }, [shown])

  const done = shown >= PARAGRAPHS.length

  return (
    <div className="relative flex min-h-[min(844px,100dvh)] w-[min(390px,100vw)] flex-col justify-center overflow-hidden rounded-none bg-[#0B1220] bg-gradient-to-b from-[#0B1220] via-[#101B30] to-[#111827] px-8 noise-bg md:min-h-[720px] md:rounded-[44px] md:border-[10px] md:border-[#1b1b1f] md:shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
      {/* 悬浮微光 */}
      <div className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-[#10AEFF]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-16 h-56 w-56 rounded-full bg-wechat-green/10 blur-3xl" />

      <div className="relative z-10">
        <div className="mb-10 text-center">
          <p className="mb-2 text-[11px] tracking-[0.4em] text-white/40">WEB INTERACTIVE GAME</p>
          <h1 className="text-[34px] font-bold leading-tight text-white drop-shadow-lg">
            莉娜去哪儿了
          </h1>
          <p className="mt-3 text-[13px] text-white/50">线上跑团失联事件 · 解谜调查</p>
        </div>

        <div className="min-h-[240px] space-y-3.5 text-[15px] leading-6 text-white/85">
          {PARAGRAPHS.slice(0, shown).map((p, i) => (
            <p key={i} className="animate-fadeUp">
              {p}
            </p>
          ))}
          {!done && (
            <span className="inline-block h-4 w-0.5 animate-breathe bg-white/70 align-middle" />
          )}
        </div>

        <div className={`mt-10 transition-opacity duration-700 ${done ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
          <button
            onClick={start}
            className="group flex w-full items-center justify-center gap-2.5 rounded-2xl border border-wechat-green/40 bg-wechat-green/15 px-6 py-4 text-[16px] font-semibold text-wechat-green shadow-[0_0_28px_rgba(7,193,96,0.25)] transition-all hover:bg-wechat-green/25 active:scale-[0.98]"
          >
            <Search size={19} className="animate-breathe" />
            开始调查
          </button>
          <p className="mt-4 text-center text-[11px] text-white/35">
            进度将自动保存在本地浏览器 · 手机或电脑均可游玩
          </p>
        </div>
      </div>
    </div>
  )
}
