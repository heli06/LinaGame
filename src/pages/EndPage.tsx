import { useEffect, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { hardRestart } from '../stores/storyStore'

const LINES = [
  '莉娜星夜兼程，一路火花带闪电地回到了家',
  '作为赔罪，莉娜给大家发了红包，久违的跑团也终于顺利进行，',
  '你可爱的群友们依然刁民频出，但你作为资深DM依然运筹帷幄统领全局',
  '当BOSS被大家群殴倒地的那一刻，你仿佛回到了学生时代，一样的欢声笑语',
  '……加班的城市夜里十一点，群里依然热闹。',
  '莉娜到底去哪儿了？——其实她哪儿也没去。',
  '她只是和千千万万个打工人一样，去工位，临时加了个班。',
]

export default function EndPage() {
  const [shown, setShown] = useState(0)
  useEffect(() => {
    if (shown >= LINES.length) return
    const id = setTimeout(() => setShown((n) => n + 1), 850)
    return () => clearTimeout(id)
  }, [shown])
  const done = shown >= LINES.length

  return (
    <div className="relative flex min-h-[min(844px,100dvh)] w-[min(390px,100vw)] flex-col justify-center overflow-hidden rounded-none bg-gradient-to-b from-[#1a1423] via-[#231a2e] to-[#2b1f33] px-8 noise-bg md:min-h-[720px] md:rounded-[44px] md:border-[10px] md:border-[#1b1b1f] md:shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
      <div className="pointer-events-none absolute -left-16 top-8 h-56 w-56 rounded-full bg-amber-400/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-12 bottom-24 h-48 w-48 rounded-full bg-rose-400/10 blur-3xl" />

      <div className="relative z-10">
        <h1 className="mb-10 animate-fadeUp text-center text-[36px] font-bold text-amber-200 drop-shadow">
          完结撒花 🎉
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
            onClick={hardRestart}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-amber-300/40 bg-amber-300/10 px-6 py-4 text-[16px] font-semibold text-amber-200 transition-all hover:bg-amber-300/20 active:scale-[0.98]"
          >
            <RotateCcw size={18} /> 重新体验一遍
          </button>
          <p className="mt-4 text-center text-[11px] text-white/35">感谢游玩 · 本故事纯属虚构 · 工号不要用根号十三</p>
        </div>
      </div>
    </div>
  )
}
