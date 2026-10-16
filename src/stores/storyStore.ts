import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { hybridStorage } from './hybridStorage'
import type { ChatMsg, PendingMsg, ScheduledMsg } from '../story/types'
import { F } from '../story/flags'

let uid = () => Math.random().toString(36).slice(2, 10)

/** 游戏内虚拟时钟：从 19:55 起，每条送达消息推进 45 秒 */
const CLOCK_START = 19 * 3600 + 55 * 60

export function fmtClock(sec: number) {
  const total = Math.floor(sec / 60) % (24 * 60)
  const h = Math.floor(total / 60)
  const mm = total % 60
  return `${h}:${String(mm).padStart(2, '0')}`
}

export interface SmsScheduled {
  id: string
  from: string
  text: string
  dueAt: number
  flag?: string
  orderId?: string
}

interface StoryState {
  started: boolean
  flags: string[]
  queue: ScheduledMsg[]
  smsQueue: SmsScheduled[]
  fired: string[]
  /** 坏结局回退点：错误选项触发时 tutu 会话已有的消息数 */
  wrongRewindIndex: number | null
  clockSec: number
  testRound: number
  /** 测试坏结局回退点：测试开始时莉娜会话已有的消息数 */
  testRewindIndex: number | null
  start: () => void
  restart: () => void
  addFlags: (fs: string[]) => void
  has: (f: string) => boolean
  removeFlags: (fs: string[]) => void
  markFired: (id: string) => void
  /** 坏结局回退：清掉 badEnded 并撤销 sendCampusWrong 的 once 标记，回到给兔兔发位置处 */
  rewindWrongCampus: () => void
  /** 记录错误选项触发时 tutu 会话已有消息数（含玩家刚发的错误消息） */
  markWrongRewind: (n: number) => void
  schedule: (msgs: PendingMsg[]) => void
  scheduleSms: (from: string, text: string, delaySec: number, flag?: string, orderId?: string) => void
  tick: () => { chat: ChatMsg[]; sms: SmsScheduled[] }
  setTestRound: (n: number) => void
}

/** 全部持久化 store 的键（本地与容器 Storage 同名，便于一并清理） */
const STORE_KEYS = ['lina-story', 'lina-profile', 'lina-phone', 'lina-chat']

/** 清空所有持久化数据并重开（本地 + 容器 Storage 一并清理） */
export function hardRestart() {
  try {
    for (const k of Object.keys(localStorage)) {
      if (k.startsWith('lina-')) localStorage.removeItem(k)
    }
  } catch {
    /* 浏览器存储不可用时忽略 */
  }
  STORE_KEYS.forEach((k) => hybridStorage.removeItem(k))
  window.location.reload()
}

export const useStoryStore = create<StoryState>()(
  persist(
    (set, get) => ({
      started: false,
      flags: [],
      queue: [],
      smsQueue: [],
      fired: [],
      wrongRewindIndex: null,
      clockSec: CLOCK_START,
      testRound: 0,
      testRewindIndex: null,

      start: () => set({ started: true, flags: [...get().flags, F.gameStarted] }),
      restart: () => hardRestart(),
      addFlags: (fs) => set((s) => ({ flags: [...new Set([...s.flags, ...fs])] })),
      has: (f) => get().flags.includes(f),
      removeFlags: (fs) => set((s) => ({ flags: s.flags.filter((f) => !fs.includes(f)) })),
      markFired: (id) => set((s) => ({ fired: [...s.fired, id] })),

      markWrongRewind: (n) => set({ wrongRewindIndex: n }),

      rewindWrongCampus: () => {
        const s = get()
        set({
          flags: s.flags.filter((f) => f !== F.badEnded),
          fired: s.fired.filter((id) => id !== 'act3-sendCampusWrong'),
          wrongRewindIndex: null,
          // 清掉尚未送达的兔兔失败回复（仍在队列中）；已送达的聊天记录在 BadEndPage 中按 wrongRewindIndex 删除
          queue: s.queue.filter((m) => m.conv !== 'tutu'),
        })
      },

      schedule: (msgs) => {
        const now = Date.now()
        const items: ScheduledMsg[] = msgs.map((m) => ({
          id: uid(),
          conv: m.conv,
          from: m.from,
          type: m.type ?? 'text',
          text: m.text,
          media: m.media,
          link: m.link,
          at: m.at,
          dueAt: now + m.delay * 1000,
        }))
        set((s) => ({ queue: [...s.queue, ...items] }))
      },

      scheduleSms: (from, text, delaySec, flag, orderId) =>
        set((s) => ({
          smsQueue: [...s.smsQueue, { id: uid(), from, text, dueAt: Date.now() + delaySec * 1000, flag, orderId }],
        })),

      /** 送达所有到期消息，并对消息盖虚拟时间戳 */
      tick: () => {
        const now = Date.now()
        const due = get().queue.filter((m) => m.dueAt <= now).sort((a, b) => a.dueAt - b.dueAt)
        const dueSms = get().smsQueue.filter((m) => m.dueAt <= now)
        if (!due.length && !dueSms.length) return { chat: [] as ChatMsg[], sms: [] as SmsScheduled[] }
        let clock = get().clockSec
        const chat: ChatMsg[] = due.map((m) => ({
          id: m.id,
          conv: m.conv,
          from: m.from,
          type: m.type,
          text: m.text,
          media: m.media,
          link: m.link,
          at: m.at,
          time: fmtClock((clock += 45)),
        }))
        set((s) => ({
          queue: s.queue.filter((m) => m.dueAt > now),
          smsQueue: s.smsQueue.filter((m) => m.dueAt > now),
          clockSec: clock,
        }))
        return { chat, sms: dueSms }
      },

      setTestRound: (n) => set({ testRound: n }),
    }),
    {
      name: 'lina-story',
      version: 1,
      storage: createJSONStorage(() => hybridStorage),
      partialize: (s) => ({
        started: s.started,
        flags: s.flags,
        queue: s.queue,
        smsQueue: s.smsQueue,
        fired: s.fired,
        clockSec: s.clockSec,
        testRound: s.testRound,
        testRewindIndex: s.testRewindIndex,
      }),
    },
  ),
)
