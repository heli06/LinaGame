import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Order {
  id: string
  addr: string
  status: 'delivering' | 'done'
  /** 触发剧情用的标记：'old' 旧地址 / 'correct' 正确地址 */
  tag?: string
}

export interface FeedbackMsg {
  from: 'me' | 'bot'
  text: string
}

interface ProfileState {
  points: number
  vip: 'none' | 'vip' | 'svip'
  orders: Order[]
  feedback: FeedbackMsg[]
  ylPhone: string
  ylWx: string
  addPoints: (n: number) => void
  spendPoints: (n: number) => boolean
  setVip: (v: 'none' | 'vip' | 'svip') => void
  placeOrder: (addr: string, tag?: string) => Order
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
      setVip: (v) => set({ vip: v }),
      placeOrder: (addr, tag) => {
        const order: Order = { id: uid(), addr, status: 'delivering', tag }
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
      partialize: (s) => ({
        points: s.points,
        vip: s.vip,
        orders: s.orders,
        feedback: s.feedback,
        ylPhone: s.ylPhone,
        ylWx: s.ylWx,
      }),
    },
  ),
)
