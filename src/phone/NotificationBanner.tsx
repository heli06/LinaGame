import { useEffect } from 'react'
import { usePhoneStore } from '../stores/phoneStore'
import { useUiStore } from '../stores/uiStore'
import { CHAR, CONV_NAME } from '../story/characters'
import type { Banner } from '../stores/phoneStore'

/** 顶部通知横幅：点击可跳转到对应会话 */
export default function NotificationBanner() {
  const banner = usePhoneStore((s) => s.banner)
  const setBanner = usePhoneStore((s) => s.setBanner)
  const openApp = usePhoneStore((s) => s.openApp)
  const ui = useUiStore

  useEffect(() => {
    if (!banner) return
    const id = setTimeout(() => setBanner(null), 4200)
    return () => clearTimeout(id)
  }, [banner, setBanner])

  if (!banner) return null

  const click = (b: Banner) => {
    setBanner(null)
    if (b.conv && b.app === 'wechat') {
      ui.getState().set({ wechatView: 'chat', wechatConv: b.conv })
    }
    if (b.conv && b.app === 'sms') {
      ui.getState().set({ smsConv: b.conv })
    }
    openApp(b.app)
  }

  const title =
    banner.conv && CHAR[banner.conv]
      ? banner.conv === 'group'
        ? CONV_NAME.group
        : CHAR[banner.conv].name
      : banner.title

  return (
    <button
      onClick={() => click(banner)}
      className="absolute inset-x-2 top-2 z-40 flex animate-slideDown items-center gap-3 rounded-2xl bg-black/80 px-4 py-3 text-left backdrop-blur-md"
    >
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white"
        style={{ background: CHAR[banner.conv ?? 'wechat']?.color ?? '#5B8FF9' }}
      >
        {CHAR[banner.conv ?? 'wechat']?.abbr ?? '微'}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] font-semibold text-white">{title}</span>
        <span className="block truncate text-[12px] text-white/70">{banner.body}</span>
      </span>
      <span className="shrink-0 text-[10px] text-white/40">现在</span>
    </button>
  )
}
