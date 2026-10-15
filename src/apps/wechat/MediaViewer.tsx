import { useState } from 'react'
import { ChevronLeft, ZoomIn, ZoomOut } from 'lucide-react'
import { useUiStore } from '../../stores/uiStore'
import { getMedia } from '../../assets/media'

const BASE_W = 350
const BASE_H = Math.min(560, 480)

/** 线索图片全屏查看器（缩放 + 原生滚动条查看细节） */
export default function MediaViewer() {
  const ui = useUiStore
  const media = useUiStore((s) => s.wechatMedia)
  const back = useUiStore((s) => s.wechatMediaBack)
  const M = getMedia(media)
  const [scale, setScale] = useState(1)

  const zoomIn = () => setScale((s) => Math.min(3, +(s + 0.25).toFixed(2)))
  const zoomOut = () => setScale((s) => Math.max(0.5, +(s - 0.25).toFixed(2)))

  const scaledW = Math.round(BASE_W * scale)
  const scaledH = Math.round(BASE_H * scale)

  return (
    <div className="flex h-full flex-col bg-black">
      <header className="flex h-12 shrink-0 items-center px-2 text-white">
        <button onClick={() => ui.getState().set({ wechatView: back })} className="p-1">
          <ChevronLeft size={26} />
        </button>
        <span className="flex-1 text-center text-[14px] text-white/70">查看图片</span>
        <span className="w-8" />
      </header>
      <div className="flex flex-1 overflow-auto">
        <div className="m-auto p-2">
          {M ? (
            <div className="animate-popIn">
              <M width={scaledW} height={scaledH} contain={scale <= 1} />
            </div>
          ) : (
            <p className="text-white/40">图片不存在</p>
          )}
        </div>
      </div>
      <div className="flex flex-col items-center gap-2 pb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={zoomOut}
            disabled={scale <= 0.5}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white active:bg-white/25 disabled:opacity-30"
          >
            <ZoomOut size={20} />
          </button>
          <span className="w-12 text-center text-[12px] tabular-nums text-white/70">
            {Math.round(scale * 100)}%
          </span>
          <button
            onClick={zoomIn}
            disabled={scale >= 3}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white active:bg-white/25 disabled:opacity-30"
          >
            <ZoomIn size={20} />
          </button>
        </div>
        {scale > 1 && <p className="text-[11px] text-white/40">放大后可滚动查看其它部分</p>}
      </div>
    </div>
  )
}
