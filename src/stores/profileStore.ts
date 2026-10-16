import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { hybridStorage } from './hybridStorage'

export interface Order {
  id: string
  addr: string
  status: 'delivering' | 'done'
  /** 触发剧情用的标记：'old' 旧地址 / 'correct' 正确地址 */
  tag?: string
  /** 下单时选中的商品快照（无则回退到默认芋泥啵啵鲜奶茶） */
  product?: { name: string; price: string; emoji: string }
}

export interface FeedbackMsg {
  from: 'me' | 'bot'
  text: string
}

export type VipLevel = 'none' | 'vip' | 'svip'

/** 音浪APP账号（切换账号页用） */
export interface YlAccount {
  id: string
  name: string
  phone: string
  /** 头像底色 */
  color: string
  level: VipLevel
}

/** 玩家自己的账号：默认自动登录 */
const OWN_ACCOUNT: YlAccount = { id: 'me', name: '许温泽', phone: '1392847105', color: '#5B8FF9', level: 'none' }

/** 可添加的测试账号：需通过"添加账号"输入手机号+密码(默认 123456)才能加入列表 */
interface AddableAccount extends YlAccount {
  password: string
}
export const TEST_ACCOUNTS: AddableAccount[] = [
  { id: 'acc-normal', name: '柠檬气泡', phone: '1358024679', color: '#22C55E', level: 'none', password: '123456' },
  { id: 'acc-vip', name: '星空漫步者', phone: '1867253904', color: '#F59E0B', level: 'vip', password: '123456' },
]

interface ProfileState {
  points: number
  vip: VipLevel
  accounts: YlAccount[]
  /** 当前登录的账号 id（许温泽默认自动登录） */
  currentAccountId: string
  orders: Order[]
  feedback: FeedbackMsg[]
  ylPhone: string
  ylWx: string
  addPoints: (n: number) => void
  spendPoints: (n: number) => boolean
  setVip: (v: VipLevel) => void
  switchAccount: (id: string) => void
  /** 添加账号（输入手机号+密码），成功返回 ok，失败返回提示 msg */
  addAccount: (phone: string, pwd: string) => { ok: boolean; msg: string }
  placeOrder: (addr: string, tag?: string, product?: { name: string; price: string; emoji: string }) => Order
  finishOrder: (id: string) => void
  pushFeedback: (from: 'me' | 'bot', text: string) => void
  setContact: (phone: string, wx: string) => void
}

let uid = () => Math.random().toString(36).slice(2, 10)

export const useProfileStore = create<ProfileState>()(
  persist(
    (set, get) => ({
      points: 0,
      vip: 'none',
      accounts: [OWN_ACCOUNT],
      currentAccountId: 'me',
      orders: [],
      feedback: [],
      ylPhone: '',
      ylWx: '',

      addPoints: (n) => set((s) => ({ points: s.points + n })),
      spendPoints: (n) => {
        if (get().points < n) return false
        set((s) => ({ points: s.points - n }))
        return true
      },
      // 兑换体验卡：升级当前账号等级，皮肤随 vip 变化
      setVip: (v) =>
        set((s) => ({
          vip: v,
          accounts: s.accounts.map((a) => (a.id === s.currentAccountId ? { ...a, level: v } : a)),
        })),
      // 切换账号：vip 同步为该账号的等级，皮肤随之变化
      switchAccount: (id) => {
        const acc = get().accounts.find((a) => a.id === id)
        if (!acc) return
        set({ currentAccountId: id, vip: acc.level })
      },
      // 添加账号：手机号需匹配测试账号且密码为 123456，成功才加入列表
      addAccount: (phone, pwd) => {
        const s = get()
        if (s.accounts.some((a) => a.phone === phone)) {
          return { ok: false, msg: '该账号已在列表中' }
        }
        const t = TEST_ACCOUNTS.find((a) => a.phone === phone)
        if (!t) return { ok: false, msg: '该手机号未注册音浪账号' }
        if (t.password !== pwd) return { ok: false, msg: '密码错误，请重试' }
        const { password: _pw, ...acc } = t
        set({ accounts: [...s.accounts, acc] })
        return { ok: true, msg: `已添加「${acc.name}」` }
      },
      placeOrder: (addr, tag, product) => {
        const order: Order = { id: uid(), addr, status: 'delivering', tag, product }
        set((s) => ({ orders: [order, ...s.orders] }))
        return order
      },
      finishOrder: (id) =>
        set((s) => ({ orders: s.orders.map((o) => (o.id === id ? { ...o, status: 'done' } : o)) })),
      pushFeedback: (from, text) => set((s) => ({ feedback: [...s.feedback, { from, text }] })),
      setContact: (phone, wx) => set({ ylPhone: phone, ylWx: wx }),
    }),
    {
      name: 'lina-profile',
      version: 1,
      storage: createJSONStorage(() => hybridStorage),
      partialize: (s) => ({
        points: s.points,
        vip: s.vip,
        accounts: s.accounts,
        currentAccountId: s.currentAccountId,
        orders: s.orders,
        feedback: s.feedback,
        ylPhone: s.ylPhone,
        ylWx: s.ylWx,
      }),
    },
  ),
)
