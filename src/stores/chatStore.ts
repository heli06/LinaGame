import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { hybridStorage } from './hybridStorage'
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
  /** 按 id 删除消息（用于坏结局回退时清掉错误选项的对话） */
  removeMsgs: (ids: string[]) => void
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
      removeMsgs: (ids) => {
        if (!ids.length) return
        const drop = new Set(ids)
        set((s) => ({ msgs: s.msgs.filter((m) => !drop.has(m.id)) }))
      },
    }),
    {
      name: 'lina-chat',
      version: 1,
      storage: createJSONStorage(() => hybridStorage),
      partialize: (s) => ({ msgs: s.msgs }),
    },
  ),
)
