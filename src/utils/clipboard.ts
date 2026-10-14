import { usePhoneStore } from '../stores/phoneStore'

/** 复制文本到剪贴板并弹出提示；不支持 clipboard API 时提示手动复制 */
export function copyText(text: string, label = '已复制') {
  const ok = () => usePhoneStore.getState().showToast(`${label}：${text}`)
  const no = () => usePhoneStore.getState().showToast('复制失败，请手动复制')
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(ok, no)
  } else {
    no()
  }
}
