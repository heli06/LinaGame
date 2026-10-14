import WeChatApp from '../apps/wechat/WeChatApp'
import TaobaoApp from '../apps/taobao/TaobaoApp'
import MapApp from '../apps/map/MapApp'
import AppStoreApp from '../apps/appstore/AppStoreApp'
import YinlangApp from '../apps/yinlang/YinlangApp'
import GenshinApp from '../apps/genshin/GenshinApp'
import SmsApp from '../apps/system/SmsApp'
import ContactsApp from '../apps/system/ContactsApp'
import SettingsApp from '../apps/system/SettingsApp'

const REGISTRY: Record<string, () => JSX.Element> = {
  wechat: WeChatApp,
  taobao: TaobaoApp,
  map: MapApp,
  appstore: AppStoreApp,
  yinlang: YinlangApp,
  genshin: GenshinApp,
  sms: SmsApp,
  contacts: ContactsApp,
  settings: SettingsApp,
}

/** APP 容器：挂载当前打开的 APP（key 已由 PhoneShell 控制，切换即重挂载） */
export default function AppWindow({ app }: { app: string }) {
  const Comp = REGISTRY[app]
  if (!Comp) return null
  return (
    <div className="absolute inset-0 animate-popIn overflow-hidden bg-white">
      <Comp />
    </div>
  )
}
