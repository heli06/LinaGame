import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { hybridStorage } from './hybridStorage'
import { CONV_APP } from '../story/flags'

export interface Banner {
  title: string
  body: string
  app: string
  conv?: string
}

export interface PhoneState {
  currentApp: string | null
  sessionSeq: number
  installed: string[]
  unread: Record<string, number>
  banner: Banner | null
  toast: string | null
  openApp: (app: string) => void
  goHome: () => void
  install: (app: string) => void
  bump: (conv: string) => void
  clearUnread: (conv: string) => void
  setBanner: (b: Banner | null) => void
  showToast: (t: string | null) => void
  appUnread: (app: string) => number
}

export const usePhoneStore = create<PhoneState>()(
  persist(
    (set, get) => ({
      currentApp: null,
      sessionSeq: 0,
      installed: ['wechat', 'taobao', 'map', 'appstore', 'sms', 'contacts'],
      unread: {},
      banner: null,
      toast: null,

      openApp: (app) =>
        set((s) => ({
          currentApp: app,
          sessionSeq: s.sessionSeq + 1,
          banner: null,
          toast: null,
        })),
      goHome: () => set((s) => ({ currentApp: null, sessionSeq: s.sessionSeq + 1 })),
      install: (app) =>
        set((s) => (s.installed.includes(app) ? s : { installed: [...s.installed, app] })),
      bump: (conv) =>
        set((s) => ({ unread: { ...s.unread, [conv]: (s.unread[conv] ?? 0) + 1 } })),
      clearUnread: (conv) => set((s) => ({ unread: { ...s.unread, [conv]: 0 } })),
      setBanner: (b) => set({ banner: b }),
      showToast: (t) => set({ toast: t }),

      appUnread: (app) => {
        const { unread } = get()
        let n = 0
        for (const [conv, c] of Object.entries(unread)) {
          if (CONV_APP[conv] === app) n += c
        }
        return n
      },
    }),
    {
      name: 'lina-phone',
      version: 1,
      storage: createJSONStorage(() => hybridStorage),
      partialize: (s) => ({
        currentApp: s.currentApp,
        sessionSeq: s.sessionSeq,
        installed: s.installed,
        unread: s.unread,
      }),
    },
  ),
)
