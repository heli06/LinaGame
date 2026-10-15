import type { ComponentType } from 'react'
import { CorridorDreamcore, BoxesPhoto, PizzaShop } from './svg/life'
import { CompanyGate, BadgeRight, InterviewDesk } from './svg/company'
import { PerfumeAd } from './svg/ad'
import linaInterview from './images/莉娜jkmac接受采访.jpg'
import deskLive from './images/兔兔远距离偷拍工位.jpg'
import linaWindow from './images/莉娜工位往外拍.jpg'
import pizzaStore from './images/达美茵披萨门店.jpg'
import moveImg from './images/搬家图片.jpg'
import boardgame from './images/桌游初具规模.jpg'
import linaDoor from './images/莉娜住处门口图片.jpg'
import linaBadge from './images/莉娜工牌拍照图.jpg'

export type MediaProps = { width?: number; height?: number; contain?: boolean }

const img = (src: string, alt: string) => ({ width, height, contain }: MediaProps) => (
  <img
    src={src}
    alt={alt}
    style={{
      display: 'block',
      width: contain ? undefined : width ? `${width}px` : undefined,
      height: 'auto',
      maxWidth: contain ? '100%' : width ? 'none' : '100%',
      maxHeight: contain ? '100%' : height ? 'none' : '100%',
    }}
  />
)

const REGISTRY: Record<string, ComponentType<MediaProps>> = {
  corridor: CorridorDreamcore,
  boxes: BoxesPhoto,
  pizza: PizzaShop,
  gate: CompanyGate,
  badgeRight: BadgeRight,
  interviewDesk: InterviewDesk,
  desk: img(deskLive, '兔兔远距离偷拍工位'),
  ad: PerfumeAd,
  linaInterview: img(linaInterview, '莉娜接受采访'),
  linaWindow: img(linaWindow, '莉娜工位窗外'),
  pizzaStore: img(pizzaStore, '达美茵披萨门店'),
  moveImg: img(moveImg, '搬家现场'),
  boardgame: img(boardgame, '桌游初具规模'),
  linaDoor: img(linaDoor, '莉娜住处门口'),
  linaBadge: img(linaBadge, '莉娜工牌拍照'),
}

export function getMedia(key: string): ComponentType<MediaProps> | null {
  return REGISTRY[key] ?? null
}
