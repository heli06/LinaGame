/**
 * 是否运行在受管平台容器内（小红书小工具 / 幻光文游社区播放页 / 爱奇艺轻互动）。
 * - 小红书：注入 window.xhs，main.tsx 渲染前挂 in-xhs 类；
 * - 幻光：注入 window.LumiMakerSdk，main.tsx 渲染前挂 in-lumi 类；
 * - 爱奇艺：iqiyi.js 注入 window.iqiyi，Bridge 可用时挂 in-iqiyi 类。
 * 在任一容器内都隐藏「外部联系方式 / 赞赏码」等可能违反平台导流、支付规则的元素。
 */
export const isHostedContainer = (): boolean => {
  if (typeof document !== 'undefined') {
    const cls = document.documentElement.classList
    if (cls.contains('in-xhs') || cls.contains('in-lumi')) return true
  }
  if (typeof window !== 'undefined') {
    const w = window as unknown as {
      xhs?: unknown
      LumiMakerSdk?: unknown
      iqiyi?: { nativeCallback?: unknown }
    }
    if (w.xhs || w.LumiMakerSdk) return true
    if (typeof w.iqiyi?.nativeCallback === 'function') return true
  }
  return false
}
