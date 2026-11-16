import type { StateStorage } from 'zustand/middleware'

/**
 * 混合持久化存储，按容器能力选择主存储：
 * - 爱奇艺轻互动（17.9.2+）：官方 Native Storage（Storage.get / Storage.set）为主，
 *   失败/低版本降级 localStorage，严格按 iqiyi.js 的异步回调形态接入；
 * - 小红书小工具（window.xhs.miniTool）：localStorage 优先，缺失时异步从容器 Storage 恢复；
 * - 普通浏览器 / 其他平台：localStorage。
 * 所有读写均容忍失败，不影响游戏可玩性。
 */

type IqiyiCallback = (data: { value?: unknown } | null | undefined, error?: unknown) => void
type IqiyiBridge = {
  nativeCallback?: (
    module: string,
    method: string,
    params: Record<string, unknown>,
    callback: IqiyiCallback,
  ) => void
}

const iqiyiBridge = (): IqiyiBridge | null => {
  if (typeof window === 'undefined') return null
  const w = window as unknown as { iqiyi?: IqiyiBridge }
  return w.iqiyi ?? null
}

/** nativeCallback 存在只代表 Bridge 可用，不等于支持 Storage（低版本同样有 Bridge） */
const hasIqiyiStorage = (): boolean => typeof iqiyiBridge()?.nativeCallback === 'function'

const miniTool = (): {
  getStorage?: (o: { key: string }) => Promise<{ data: string | null }>
  setStorage?: (o: { key: string; data: string }) => Promise<unknown>
  removeStorage?: (o: { key: string }) => Promise<unknown>
} | null => {
  const w = window as unknown as { xhs?: { miniTool?: Record<string, unknown> } }
  const mt = w.xhs && w.xhs.miniTool
  return mt ? (mt as never) : null
}

const readLocal = (key: string): string | null => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
const writeLocal = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* 忽略：容器可能禁用/清理浏览器存储 */
  }
}
const removeLocal = (key: string) => {
  try {
    localStorage.removeItem(key)
  } catch {
    /* 忽略 */
  }
}

function iqiyiGet(key: string): Promise<string | null> {
  const bridge = iqiyiBridge()
  if (!bridge || typeof bridge.nativeCallback !== 'function') return Promise.resolve(null)
  return new Promise((resolve) => {
    let settled = false
    let timer: ReturnType<typeof setTimeout> | undefined
    const done = (value: string | null) => {
      if (settled) return
      settled = true
      if (timer) clearTimeout(timer)
      resolve(value)
    }
    timer = setTimeout(() => done(null), 1500)
    try {
      bridge.nativeCallback!('Storage', 'get', { key }, (data, error) => {
        if (error) {
          done(null)
          return
        }
        // 成功但 value 为空：交给调用方回退 localStorage（低版本升级兼容）
        const value = data && typeof data.value === 'string' ? data.value : ''
        done(value !== '' ? value : null)
      })
    } catch {
      done(null)
    }
  })
}

function iqiyiSet(key: string, value: string): Promise<boolean> {
  const bridge = iqiyiBridge()
  if (!bridge || typeof bridge.nativeCallback !== 'function') return Promise.resolve(false)
  return new Promise((resolve) => {
    let settled = false
    let timer: ReturnType<typeof setTimeout> | undefined
    const done = (ok: boolean) => {
      if (settled) return
      settled = true
      if (timer) clearTimeout(timer)
      resolve(ok)
    }
    timer = setTimeout(() => done(false), 1500)
    try {
      bridge.nativeCallback!('Storage', 'set', { key, value }, (_data, error) => done(!error))
    } catch {
      done(false)
    }
  })
}

function fromMiniTool(key: string): Promise<string | null> {
  const mt = miniTool()
  if (!mt || typeof mt.getStorage !== 'function') return Promise.resolve(null)
  try {
    return mt
      .getStorage({ key })
      .then((r) => (r && r.data != null ? r.data : null))
      .catch(() => null)
  } catch {
    return Promise.resolve(null)
  }
}

function toMiniTool(key: string, value: string) {
  const mt = miniTool()
  if (mt && typeof mt.setStorage === 'function') {
    try {
      Promise.resolve(mt.setStorage({ key, data: value })).catch(() => {})
    } catch {
      /* 忽略：镜像写失败不影响本地 */
    }
  }
}

function removeFromMiniTool(key: string) {
  const mt = miniTool()
  if (mt && typeof mt.removeStorage === 'function') {
    try {
      Promise.resolve(mt.removeStorage({ key })).catch(() => {})
    } catch {
      /* 忽略 */
    }
  }
}

export const hybridStorage: StateStorage = {
  getItem: (name) => {
    if (!hasIqiyiStorage()) {
      const local = readLocal(name)
      return local != null ? local : fromMiniTool(name)
    }
    // 爱奇艺容器：Native Storage 为主，只有为空/失败时才读 localStorage 与旧容器缓存
    const local = readLocal(name)
    return iqiyiGet(name).then((native) => {
      if (native != null) return native
      if (local != null) return local
      return fromMiniTool(name)
    })
  },
  setItem: (name, value) => {
    if (hasIqiyiStorage()) {
      // 按官方规范：Storage.set 成功只写 Native，不再重复写 localStorage
      void iqiyiSet(name, value).then((ok) => {
        if (!ok) writeLocal(name, value)
      })
      return
    }
    writeLocal(name, value)
    toMiniTool(name, value)
  },
  removeItem: (name) => {
    removeLocal(name)
    if (hasIqiyiStorage()) {
      // Storage 无独立 remove 接口：写入空值即视为清空，且本地副本已删除
      void iqiyiSet(name, '')
      return
    }
    removeFromMiniTool(name)
  },
}
