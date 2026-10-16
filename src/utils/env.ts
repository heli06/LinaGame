/**
 * 是否运行在小红书小工具容器内。
 * 容器注入 window.xhs，且 main.tsx 在渲染前已将 <html> 挂上 in-xhs 类，
 * 这里两者任一成立即判定为容器环境（用于差异化展示、规避平台合规风险）。
 */
export const isXhs = (): boolean => {
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('in-xhs')) {
    return true
  }
  if (typeof window !== 'undefined' && (window as unknown as { xhs?: unknown }).xhs) {
    return true
  }
  return false
}
