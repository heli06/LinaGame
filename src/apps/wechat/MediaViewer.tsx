import { ChevronLeft, ZoomIn } from 'lucide-react'
import { useUiStore } from '../../stores/uiStore'
import { getMedia, MEDIA_CAPTION } from '../../assets/media'

/** 线索图片全屏查看器 */
export default function MediaViewer() {
  const ui = useUiStore
  const media = useUiStore((s) => s.wechatMedia)
  const back = useUiStore((s) => s.wechatMediaBack)
  const M = getMedia(media)

  return (
    <div className="flex h-full flex-col bg-black">
      <header className="flex h-12 shrink-0 items-center px-2 text-white">
        <button
          onClick={() => ui.getState().set({ wechatView: back })}
          className="p-1"
        >
          <ChevronLeft size={26} />
        </button>
        <span className="flex-1 text-center text-[14px] text-white/70">查看图片</span>
        <span className="w-8" />
      </header>
      <div className="flex flex-1 items-center justify-center overflow-hidden px-2">
        {M ? (
          <div className="animate-popIn">
            <M width={350} height={Math.min(560, 480)} />
          </div>
        ) : (
          <p className="text-white/40">图片不存在</p>
        )}
      </div>
      <div className="flex items-center justify-center gap-1.5 pb-8 text-[11px] text-white/40">
        <ZoomIn size={12} />
        {MEDIA_CAPTION[media] ?? '点击图片以外的区域返回'}
      </div>
    </div>
  )
}
