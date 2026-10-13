import type { ComponentType } from 'react'
import { CorridorDreamcore, BoxesPhoto, PizzaShop } from './svg/life'
import { CompanyGate, BadgeRight, InterviewDesk, DeskLive } from './svg/company'
import { ShakeAd } from './svg/ad'
import linaInterview from './images/莉娜jkmac接受采访.png'

export type MediaProps = { width?: number; height?: number }

const REGISTRY: Record<string, ComponentType<MediaProps>> = {
  corridor: CorridorDreamcore,
  boxes: BoxesPhoto,
  pizza: PizzaShop,
  gate: CompanyGate,
  badgeRight: BadgeRight,
  interviewDesk: InterviewDesk,
  desk: DeskLive,
  ad: ShakeAd,
  linaInterview: () => (
    <img
      src={linaInterview}
      alt="莉娜接受采访"
      style={{ display: 'block', width: 'auto', height: 'auto', maxWidth: '100%', maxHeight: '100%' }}
    />
  ),
}

export const MEDIA_CAPTION: Record<string, string> = {
  corridor: '梦核走廊 · 门牌上写着她的房号',
  boxes: '搬家纸箱堆成的山',
  pizza: '达美茵披萨（网商路店）门头',
  gate: '公司大门合照 · 注意门头的公司名',
  badgeRight: '入职第一天 · 工牌只拍到了一半',
  interviewDesk: '员工专访配图 · 一楼靠窗的工位',
  linaInterview: '黑客马拉松一等奖得主莉娜接受采访',
  desk: '兔兔现场直击 · 莉娜正在加班',
  ad: '摇一摇广告 · 关闭按钮小得离谱',
}

export function getMedia(key: string): ComponentType<MediaProps> | null {
  return REGISTRY[key] ?? null
}
