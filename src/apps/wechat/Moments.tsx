import { ChevronLeft, Camera, Heart, MessageCircle, MoreHorizontal } from 'lucide-react'
import { useUiStore } from '../../stores/uiStore'
import { dispatch } from '../../story/engine'
import { getMedia } from '../../assets/media'
import { MOMENTS } from '../../story/data/moments'
import { CHAR, resolveName } from '../../story/characters'
import Avatar from '../../components/Avatar'

export default function Moments() {
  const ui = useUiStore
  const back = () => ui.getState().set({ wechatView: 'list' })

  return (
    <div className="flex h-full flex-col bg-[#F7F7F7]">
      <header className="flex h-12 shrink-0 items-center gap-2 bg-[#F7F7F7] px-2">
        <button onClick={back} className="p-1 text-ink-1">
          <ChevronLeft size={26} />
        </button>
        <h1 className="flex-1 text-center text-[16px] font-semibold text-ink-1">朋友圈</h1>
        <Camera size={22} className="text-ink-1" />
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        {/* 封面 */}
        <div className="relative h-44 bg-gradient-to-br from-[#2C3A59] via-[#1F2B45] to-[#141B2D]">
          <div className="absolute -bottom-6 right-4 flex items-end gap-3">
            <span className="text-[15px] font-semibold text-white drop-shadow">{CHAR.me.name}</span>
            <Avatar id="me" size={60} radius={9} />
          </div>
        </div>

        <div className="pt-10">
          {MOMENTS.map((p, i) => {
            const M = p.media ? getMedia(p.media) : null
            return (
              <div key={i} className="mb-2 flex gap-3 bg-white px-4 py-3">
                <Avatar id={p.id} size={40} radius={6} />
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] font-medium text-[#576B95]">{resolveName(p.name)}</p>
                  <p className="mt-1 whitespace-pre-wrap text-[14px] leading-5 text-ink-1">{p.text}</p>
                  {M && (
                    <button
                      onClick={() => {
                        ui.getState().set({ wechatView: 'media', wechatMedia: p.media!, wechatMediaBack: 'moments' })
                        dispatch({ type: 'mediaView', payload: { media: p.media } })
                      }}
                      className="mt-2 overflow-hidden rounded-md border border-black/5 transition active:scale-95"
                    >
                      <M width={200} height={200} />
                    </button>
                  )}
                  {p.location && <p className="mt-1.5 text-[11px] text-ink-3">{p.location}</p>}
                  <p className="mt-1.5 text-[11px] text-ink-3">{p.time}</p>
                  {(p.likes?.length || p.comments?.length) && (
                    <div className="mt-2 rounded-md bg-[#F5F5F5] px-2.5 py-1.5 text-[12px] leading-5">
                      {p.likes?.length ? (
                        <p className="flex flex-wrap items-center gap-1 text-[#576B95]">
                          <Heart size={11} className="fill-[#576B95]" />
                          {p.likes?.map((l) => resolveName(l)).join('、')}
                        </p>
                      ) : null}
                      {p.comments?.map((c, j) => (
                        <p key={j} className="text-ink-1">
                          <span className="text-[#576B95]">{resolveName(c.from)}</span>：{c.text}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
                <MoreHorizontal size={16} className="shrink-0 text-ink-3" />
              </div>
            )
          })}
          <div className="flex items-center justify-center gap-1 py-6 text-[11px] text-ink-3">
            <MessageCircle size={12} /> 到底了
          </div>
        </div>
      </div>
    </div>
  )
}
