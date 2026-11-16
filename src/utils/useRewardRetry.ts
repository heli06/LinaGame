import { useEffect, useRef, useState } from 'react'
import { isIqiyiContainer, playRewardAd } from './rewardAd'

/**
 * 回溯 / 重开按钮的激励广告门禁：
 * - 非爱奇艺容器：直接执行原逻辑，行为不变；
 * - 爱奇艺容器：先播激励广告，仅 code === 1001 时执行原逻辑，
 *   失败留在当前页并通过按钮提示，可重试。
 */
export function useRewardRetry(onSuccess: () => void) {
  const [busy, setBusy] = useState(false)
  const [hint, setHint] = useState('')
  const hintTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => {
    if (hintTimer.current) clearTimeout(hintTimer.current)
  }, [])

  const showHint = (message: string) => {
    setHint(message)
    if (hintTimer.current) clearTimeout(hintTimer.current)
    hintTimer.current = setTimeout(() => setHint(''), 2600)
  }

  const run = async () => {
    if (busy) return
    if (!isIqiyiContainer()) {
      onSuccess()
      return
    }
    setBusy(true)
    setHint('')
    const result = await playRewardAd()
    setBusy(false)
    if (result.ok) {
      onSuccess()
      return
    }
    showHint(
      result.code === 1002
        ? '拉起广告成功但激励失败，请重试'
        : result.code === 1003
          ? '广告加载失败，请重试'
          : result.message
            ? `广告未完成：${result.message}`
            : '广告未完成，请重试',
    )
  }

  /** 按钮文案：广告播放中 / 失败提示 / 原始文案 */
  const label = (normal: string) => (busy ? '广告播放中……' : hint || normal)

  return { run, busy, label }
}
