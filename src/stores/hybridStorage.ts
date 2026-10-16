import type { StateStorage } from 'zustand/middleware'

/**
 * 混合持久化存储：
 * - 同步优先读写浏览器 localStorage（低版本客户端 / 非容器环境的降级方案）；
 * - 在小红书小工具容器内（客户端 9.46+ 注入 window.xhs.miniTool）双写到官方 Storage API，
 *   且当 localStorage 缺失时异步从容器 Storage 恢复，容忍容器清理浏览器存储。
 * 所有读写均容忍失败，不影响游戏可玩性（容器不保证浏览器存储长期有效）。
 */
const miniTool = (): {
  getStorage?: (o: { key: string }) => Promise<{ data: string | null }>
  setStorage?: (o: { key: string; data: string }) => Promise<unknown>
  removeStorage?: (o: { key: string }) => Promise<unknown>
} | null => {
  const w = window as unknown as { xhs?: { miniTool?: Record<string, unknown> } }
  const mt = w.xhs && w.xhs.miniTool
  return mt ? (mt as never) : null
}

export const hybridStorage: StateStorage = {
  getItem: (name) => {
    let local: string | null = null
    try {
      local = localStorage.getItem(name)
    } catch {
      /* 浏览器存储不可用时忽略，走容器恢复 */
    }
    if (local != null) return local
    const mt = miniTool()
    if (!mt || typeof mt.getStorage !== 'function') return null
    // 本地缓存缺失：异步尝试从容器 Storage 恢复（zustand persist 支持异步 getItem）
    try {
      return mt
        .getStorage({ key: name })
        .then((r) => (r && r.data != null ? r.data : null))
        .catch(() => null)
    } catch {
      return null
    }
  },
  setItem: (name, value) => {
    try {
      localStorage.setItem(name, value)
    } catch {
      /* 忽略：容器可能禁用/清理浏览器存储 */
    }
    const mt = miniTool()
    if (mt && typeof mt.setStorage === 'function') {
      try {
        Promise.resolve(mt.setStorage({ key: name, data: value })).catch(() => {})
      } catch {
        /* 忽略：镜像写失败不影响本地 */
      }
    }
  },
  removeItem: (name) => {
    try {
      localStorage.removeItem(name)
    } catch {
      /* 忽略 */
    }
    const mt = miniTool()
    if (mt && typeof mt.removeStorage === 'function') {
      try {
        Promise.resolve(mt.removeStorage({ key: name })).catch(() => {})
      } catch {
        /* 忽略 */
      }
    }
  },
}
