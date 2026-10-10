import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ChatMsg } from '../story/types'
import { fmtClock, useStoryStore } from './storyStore'
import { INITIAL_MSGS } from '../story/data/history'

let uid = () => Math.random().toString(36).slice(2, 10)

interface ChatState {
  msgs: ChatMsg[]
  append: (list: ChatMsg[]) => void
  /** 玩家发送消息 */
  send: (conv: string, text: string, at?: boolean) => void
  sendSystem: (conv: string, text: string) => void
}

export const normalize = (s: string) =>
  s.trim().toLowerCase().replace(/\s+/g, '').replace(/[，,。.、？?！!：:；;""''""'']/g, '')

export const useChatStore = create<ChatState>()(
  persist(
    (set) => ({
      msgs: INITIAL_MSGS.map((m) => ({ ...m })),
      append: (list) => {
        if (!list.length) return
        set((s) => ({ msgs: [...s.msgs, ...list] }))
      },
      send: (conv, text, at) => {
        const time = fmtClock(useStoryStore.getState().clockSec)
        set((s) => ({ msgs: [...s.msgs, { id: uid(), conv, from: 'me', type: 'text', text, at, time }] }))
      },
      sendSystem: (conv, text) => {
        const time = fmtClock(useStoryStore.getState().clockSec)
        set((s) => ({ msgs: [...s.msgs, { id: uid(), conv, from: 'system', type: 'system', text, time }] }))
      },
    }),
    {
      name: 'lina-chat',
      version: 1,
      partialize: (s) => ({ msgs: s.msgs }),
    },
  ),
)
