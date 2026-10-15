import {
  MessageCircle,
  ShoppingBag,
  Map as MapIcon,
  LayoutGrid,
  MessageSquare,
  Phone,
  AudioWaveform,
  Gamepad2,
  Settings,
} from 'lucide-react'
import { usePhoneStore } from '../stores/phoneStore'
import { useStoryStore } from '../stores/storyStore'
import { APPS, CONV_APP, F } from '../story/flags'
import type { AppId } from '../story/flags'

const ICONS: Record<string, typeof MessageCircle> = {
  wechat: MessageCircle,
  taobao: ShoppingBag,
  map: MapIcon,
  appstore: LayoutGrid,
  sms: MessageSquare,
  contacts: Phone,
  yinlang: AudioWaveform,
  genshin: Gamepad2,
}

export default function HomeScreen() {
  const installed = usePhoneStore((s) => s.installed)
  const openApp = usePhoneStore((s) => s.openApp)
  const showToast = usePhoneStore((s) => s.showToast)
  // 直接订阅 unread，保证红点数量变化时能触发重渲染
  const unread = usePhoneStore((s) => s.unread)
  const goSettings = usePhoneStore.getState().openApp
  const groupOpened = useStoryStore((s) => s.flags.includes(F.groupOpened))

  const apps = installed as AppId[]

  const appUnread = (app: AppId) =>
    Object.entries(unread).reduce(
      (n, [conv, c]) => (CONV_APP[conv] === app ? n + c : n),
      0,
    )

  const handleOpen = (id: AppId) => {
    if (id === 'taobao' && !groupOpened) {
      showToast('跑团要开始了，外卖等会儿再点')
      return
    }
    openApp(id)
  }

  return (
    <div className="relative flex h-full flex-col px-5 pb-6 pt-3 text-white">
      <div className="grid grid-cols-4 gap-x-4 gap-y-6">
        {apps.map((id) => {
          const meta = APPS[id]
          const Icon = ICONS[id] ?? LayoutGrid
          const badge = appUnread(id)
          return (
            <button
              key={id}
              onClick={() => handleOpen(id)}
              className="group flex flex-col items-center gap-1.5"
            >
              <span className="relative transition-transform active:scale-90">
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-[16px] text-white shadow-lg shadow-black/40 group-hover:brightness-110"
                  style={{ background: `linear-gradient(145deg, ${meta.color}, ${meta.color}cc)` }}
                >
                  <Icon size={28} strokeWidth={2} />
                </span>
                {badge > 0 && (
                  <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-danger px-1 text-[11px] font-bold text-white shadow animate-breathe">
                    {badge > 99 ? '99+' : badge}
                  </span>
                )}
              </span>
              <span className="text-[12px] text-white/90 drop-shadow">{meta.name}</span>
            </button>
          )
        })}
      </div>

      <div className="mt-auto flex items-center justify-between px-2 text-white/50">
        <span className="text-[11px]">微鸟OS 4.6 · 周六 晴</span>
        <button
          onClick={() => goSettings('settings')}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition active:scale-90"
          aria-label="设置"
        >
          <Settings size={16} />
        </button>
      </div>
    </div>
  )
}
