import { Signal, Wifi, BatteryFull } from 'lucide-react'

export default function StatusBar({ time }: { time: string }) {
  return (
    <div className="relative z-20 flex h-11 shrink-0 items-center justify-between px-6 pt-1 text-[13px] font-semibold text-white">
      <span className="tabular-nums tracking-wide">{time}</span>
      <div className="flex items-center gap-1.5">
        <Signal size={14} strokeWidth={2.5} />
        <Wifi size={14} strokeWidth={2.5} />
        <BatteryFull size={18} strokeWidth={2} />
      </div>
      {/* 刘海 */}
      <div className="absolute left-1/2 top-1.5 h-7 w-24 -translate-x-1/2 rounded-full bg-black/90 md:block hidden" />
    </div>
  )
}
