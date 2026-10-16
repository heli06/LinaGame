import { usePhoneStore } from '../stores/phoneStore'

/** 是否运行在小红书小工具容器内（容器注入 window.xhs） */
const inXhs = () => typeof window !== 'undefined' && !!(window as unknown as { xhs?: unknown }).xhs

/**
 * 复制文本到剪贴板并弹出提示。
 * - 普通浏览器 / WAOOGAME：使用 clipboard API 真复制；
 * - 小工具容器内：剪贴板为容器禁用能力（此分支不可达），改为展示文本引导手动选中复制。
 */
export function copyText(text: string, label = '文本') {
  const ui = usePhoneStore.getState()
  if (inXhs()) {
    ui.showToast(`${label}：${text}（长按文本可选中复制）`)
    return
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(
        () => ui.showToast(`已复制：${text}`),
        () => ui.showToast('复制失败，请手动复制'),
      )
  } else {
    ui.showToast('复制失败，请手动复制')
  }
}
