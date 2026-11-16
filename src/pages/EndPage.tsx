import { useEffect, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { hardRestart } from '../stores/storyStore'
import rewardQR from '../assets/images/赞赏码.jpg'
import { copyText } from '../utils/clipboard'
import { isHostedContainer } from '../utils/env'
import { useRewardRetry } from '../utils/useRewardRetry'

const LINES = [
  '莉娜星夜兼程，一路火花带闪电地回到了家',
  '作为赔罪，莉娜给大家发了红包，久违的跑团也终于顺利进行',
  '你可爱的群友们依然刁民频出，但你作为资深DM依然运筹帷幄统领全局',
  '当BOSS被大家群殴倒地的那一刻，你仿佛回到了学生时代，一样的欢声笑语',
  '跑团结束已经是凌晨两点，群里依然热闹非凡',
  '莉娜去哪儿了？——其实她也没走多远',
  '她只是和千千万万个打工人一样，去工位，临时加了个班',
]

export default function EndPage() {
  const [shown, setShown] = useState(0)
  useEffect(() => {
    if (shown >= LINES.length) return
    const id = setTimeout(() => setShown((n) => n + 1), 850)
    return () => clearTimeout(id)
  }, [shown])
  const done = shown >= LINES.length
  const [showReward, setShowReward] = useState(false)
  const { run, busy, label } = useRewardRetry(hardRestart)

  return (
    <div className="relative flex min-h-[min(844px,100dvh)] w-[min(390px,100vw)] flex-col justify-center overflow-hidden rounded-none bg-[#1a1423] bg-gradient-to-b from-[#1a1423] via-[#231a2e] to-[#2b1f33] px-8 noise-bg md:min-h-[720px] md:rounded-[44px] md:border-[10px] md:border-[#1b1b1f] md:shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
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
            onClick={run}
            disabled={busy}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-amber-300/40 bg-amber-300/10 px-6 py-4 text-[16px] font-semibold text-amber-200 transition-all hover:bg-amber-300/20 active:scale-[0.98] disabled:opacity-60"
          >
            <RotateCcw size={18} /> {label('重新体验一遍')}
          </button>
          {!isHostedContainer() && (
            <button
              onClick={() => setShowReward(true)}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border border-amber-300/40 bg-amber-300/10 px-6 py-4 text-[16px] font-semibold text-amber-200 transition-all hover:bg-amber-300/20 active:scale-[0.98]"
            >
              赞赏作者
            </button>
          )}
          <p className="mt-4 text-center text-[11px] text-white/35">感谢游玩</p>
        </div>
      </div>
      {showReward && !isHostedContainer() && (
        <div
          className="absolute inset-0 z-20 flex items-center justify-center bg-black/70 px-8"
          onClick={() => setShowReward(false)}
        >
          <div
            className="w-full max-w-[300px] rounded-2xl bg-white p-6 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-[16px] font-semibold text-ink-1">赞赏作者</p>
            <img src={rewardQR} alt="赞赏码" className="mx-auto mt-3 w-60 rounded-lg" />
            <button
              onClick={() => copyText('1109840140', '游戏交流群')}
              className="mx-auto mt-3 flex items-center gap-1 text-[13px] text-ink-2 active:opacity-60"
            >
              游戏交流群 QQ：1109840140
              <span className="text-[11px] text-ink-3">（点击复制）</span>
            </button>
            <button
              onClick={() => setShowReward(false)}
              className="mt-5 w-full rounded-full bg-amber-400 py-2.5 text-[14px] font-semibold text-white active:scale-[0.98]"
            >
              关闭
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
