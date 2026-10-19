import { useEffect, useState } from 'react'
import { PhoneOff, Video } from 'lucide-react'
import { useUiStore } from '../../stores/uiStore'
import Avatar from '../../components/Avatar'

/** 微鸟语音通话界面：莉娜永远无人接听 */
export default function CallScreen() {
  const ui = useUiStore
  const target = useUiStore((s) => s.callTarget) || 'lina'
  const [sec, setSec] = useState(0)
  const [ended, setEnded] = useState(false)

  useEffect(() => {
    const id = setInterval(() => setSec((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (sec >= 12 && !ended) setEnded(true)
  }, [sec, ended])

  return (
    <div className="relative flex h-full flex-col items-center bg-[#282C34] bg-gradient-to-b from-[#282C34] via-[#1E2229] to-[#16181D]">
      <div className="mt-20 flex flex-col items-center">
        <Avatar id={target} size={92} radius={14} />
        <p className="mt-5 text-[22px] font-semibold text-white">{target === 'lina' ? '莉娜' : target}</p>
        <p className="mt-3 animate-breathe text-[14px] text-white/60">
          {!ended ? '正在等待对方接受邀请…' : '对方暂时无法接听'}
        </p>
        <p className="mt-1 text-[12px] text-white/30">{!ended ? `响铃 ${sec}s` : '已响铃 12 秒'}</p>
      </div>

      <div className="mt-auto mb-24 flex flex-col items-center gap-8">
        <button className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-white active:scale-90">
          <Video size={24} />
        </button>
        <button
          onClick={() => ui.getState().set({ wechatView: 'chat', wechatConv: target })}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-danger text-white shadow-lg shadow-danger/40 transition active:scale-90"
        >
          <PhoneOff size={26} />
        </button>
        <p className="text-[11px] text-white/30">微鸟语音通话 · 拒绝所有花里胡哨</p>
      </div>
    </div>
  )
}
