import { Home } from 'lucide-react'
import { useStoryStore } from '../stores/storyStore'
import { fmtClock } from '../stores/storyStore'
import { usePhoneStore } from '../stores/phoneStore'
import StatusBar from './StatusBar'
import HomeScreen from './HomeScreen'
import AppWindow from './AppWindow'
import NotificationBanner from './NotificationBanner'
import Toast from './Toast'

/** 仿手机机身边框：桌面端居中展示，移动端全屏 */
export default function PhoneShell() {
  const clockSec = useStoryStore((s) => s.clockSec)
  const currentApp = usePhoneStore((s) => s.currentApp)
  const sessionSeq = usePhoneStore((s) => s.sessionSeq)
  const goHome = usePhoneStore((s) => s.goHome)

  return (
    <div className="phone-scope relative w-[min(390px,100vw)] h-[min(844px,100dvh)] overflow-hidden bg-night-1 shadow-[0_30px_80px_rgba(0,0,0,0.6)] md:rounded-[44px] md:border-[10px] md:border-[#1b1b1f]">
      {/* 壁纸层（APP 后面隐约可见） */}
      <div className="absolute inset-0 bg-[#17233d] bg-gradient-to-b from-[#17233d] via-[#101b30] to-[#0b1220]" />
      <div className="phone-inner relative z-10 flex h-full flex-col">
        <StatusBar time={fmtClock(clockSec)} />
        <div className="relative flex-1 overflow-hidden">
          {currentApp ? <AppWindow key={sessionSeq} app={currentApp} /> : <HomeScreen />}
        </div>
        {/* 系统返回条：在 APP 内显示清晰的"返回桌面"按钮；桌面时仅保留细手势条 */}
        {currentApp ? (
          <button
            aria-label="返回桌面"
            onClick={goHome}
            className="flex h-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 bg-black/90 text-white/85 transition active:scale-[0.98] active:bg-black active:text-white"
          >
            <Home size={16} />
            <span className="text-[13px] font-medium">返回桌面</span>
          </button>
        ) : (
          <button
            aria-label="回到桌面"
            onClick={goHome}
            className="flex h-6 shrink-0 cursor-pointer items-center justify-center bg-black/85 transition active:bg-black"
          >
            <span className="h-[5px] w-24 rounded-full bg-white/45" />
          </button>
        )}
      </div>
      <NotificationBanner />
      <Toast />
    </div>
  )
}
