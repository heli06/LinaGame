/** 调试/分享直达口令：?app=yinlang 时跳过前置限制，直接安装并打开音浪 */
export const isYinlangUnlocked = (): boolean => {
  if (typeof window === 'undefined') return false
  return new URLSearchParams(window.location.search).get('app') === 'yinlang'
}
