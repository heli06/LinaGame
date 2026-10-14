import { create } from 'zustand'

/** 各 APP 的界面导航状态（不持久化，刷新回到各自首页） */
export type WechatView =
  | 'list'
  | 'chat'
  | 'moments'
  | 'media'
  | 'contactProfile'
  | 'official'
  | 'article'
  | 'call'
  | 'search'

interface UiState {
  wechatView: WechatView
  wechatConv: string
  wechatScrollTo: string | null
  wechatMedia: string
  wechatMediaBack: 'moments' | 'chat' | 'article' | 'official'
  wechatArticle: string
  wechatProfileOf: string
  mapKeyword: string
  smsConv: string | null
  taobaoView: 'home' | 'product' | 'address' | 'newAddress' | 'order'
  taobaoProduct: string | null
  taobaoOrderId: string
  taobaoCustomAddr: string
  yinlangView: 'home' | 'points' | 'vip' | 'feedback' | 'service' | 'reward' | 'account'
  callTarget: string
  set: (patch: Partial<UiState>) => void
  reset: () => void
}

const initial = {
  wechatView: 'list' as WechatView,
  wechatConv: 'group',
  wechatScrollTo: null,
  wechatMedia: '',
  wechatMediaBack: 'moments' as UiState['wechatMediaBack'],
  wechatArticle: '',
  wechatProfileOf: '',
  mapKeyword: '',
  smsConv: null as string | null,
  taobaoView: 'home' as UiState['taobaoView'],
  taobaoProduct: null,
  taobaoOrderId: '',
  taobaoCustomAddr: '',
  yinlangView: 'home' as UiState['yinlangView'],
  callTarget: '',
}

export const useUiStore = create<UiState>((set) => ({
  ...initial,
  set: (patch) => set(patch),
  reset: () => set(initial),
}))
