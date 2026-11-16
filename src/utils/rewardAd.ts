/**
 * 爱奇艺激励广告（JSBridge）封装。
 *
 * 依据官方文档：Ad.showRewardAdByH5Game（仅主 Frame、URL 通过沙箱策略的页面可用）。
 * - 第二参数固定为空对象 {}；
 * - 每次调用仅回调一次，且只使用第一个参数 data（无 error 参数、无 error 字段）；
 * - data 始终包含 code 与 message，仅 code === 1001 表示激励成功；
 * - 存在未完成的广告请求时不得重复调用。
 *
 * 非爱奇艺容器（普通浏览器 / 小红书 / 幻光）不调用 Bridge，直接返回失败，
 * 由调用方保持原有行为。
 */

type AdCallback = (data: { code?: number | string; message?: string }) => void
type IqiyiBridge = {
  nativeCallback?: (
    module: string,
    method: string,
    params: Record<string, unknown>,
    callback: AdCallback,
  ) => void
}

export type RewardAdResult = {
  ok: boolean
  code: number | string | null
  message: string
}

const iqiyiBridge = (): IqiyiBridge | null => {
  if (typeof window === 'undefined') return null
  return (window as unknown as { iqiyi?: IqiyiBridge }).iqiyi ?? null
}

/** 是否处于爱奇艺轻互动容器（Bridge 可用） */
export const isIqiyiContainer = (): boolean => typeof iqiyiBridge()?.nativeCallback === 'function'

/** 防止广告未回调时重复拉起；超时只解锁，不重试，避免重复上报 */
let pending = false
const CALLBACK_TIMEOUT_MS = 60_000

export function playRewardAd(): Promise<RewardAdResult> {
  const bridge = iqiyiBridge()
  if (!bridge || typeof bridge.nativeCallback !== 'function') {
    return Promise.resolve({ ok: false, code: null, message: '当前环境不支持激励广告' })
  }
  if (pending) {
    return Promise.resolve({ ok: false, code: null, message: '广告正在进行中' })
  }

  pending = true
  return new Promise((resolve) => {
    let settled = false
    let timer: ReturnType<typeof setTimeout> | undefined
    const finish = (result: RewardAdResult) => {
      if (settled) return
      settled = true
      if (timer) clearTimeout(timer)
      pending = false
      resolve(result)
    }

    timer = setTimeout(() => {
      finish({ ok: false, code: 'timeout', message: '广告回调超时' })
    }, CALLBACK_TIMEOUT_MS)

    try {
      bridge.nativeCallback!('Ad', 'showRewardAdByH5Game', {}, (data) => {
        const code = data && data.code != null ? data.code : null
        const message = data && typeof data.message === 'string' ? data.message : ''
        finish({ ok: code === 1001, code, message })
      })
    } catch (e) {
      finish({
        ok: false,
        code: 'exception',
        message: e instanceof Error ? e.message : String(e),
      })
    }
  })
}
