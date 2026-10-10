import { ChevronLeft, MessageCircle, Phone } from 'lucide-react'
import { useUiStore } from '../../stores/uiStore'
import { CHAR } from '../../story/characters'
import { dispatch } from '../../story/engine'
import Avatar from '../../components/Avatar'

const SIG: Record<string, string> = {
  lina: '√13 是无理数，我是有理数的反义词',
  tutu: '桌游永远打不过骰娘',
  awei: '不加班，加班费也不行',
  mianmian: '本群唯一的非互联网人',
  laok: 'K',
}

export default function ContactProfile() {
  const ui = useUiStore
  const id = useUiStore((s) => s.wechatProfileOf)
  const c = CHAR[id]
  if (!c) return null

  return (
    <div className="flex h-full flex-col bg-[#EDEDED]">
      <header className="flex h-12 shrink-0 items-center px-2">
        <button onClick={() => ui.getState().set({ wechatView: 'list' })} className="p-1 text-ink-1">
          <ChevronLeft size={26} />
        </button>
      </header>
      <div className="flex items-center gap-4 bg-white px-5 py-6">
        <Avatar id={id} size={62} radius={9} />
        <div className="flex-1">
          <p className="text-[11px] text-ink-3">昵称</p>
          <p className="text-[17px] font-semibold text-ink-1">{c.nickname}</p>
          <p className="mt-1 text-[12px] text-ink-2">微鸟号：{id === 'lina' ? 'lina_sqrt13' : id + '_2023'}</p>
          <p className="mt-0.5 text-[12px] text-ink-2">地区：浙江 杭州</p>
        </div>
      </div>
      <div className="mt-2 bg-white px-5 py-3.5">
        <p className="text-[12px] text-ink-3">个性签名</p>
        <p className="mt-1 text-[14px] text-ink-1">{SIG[id] ?? '这个人很懒'}</p>
      </div>

      {id !== 'lina' && id !== 'tutu' ? (
        <p className="mt-8 px-8 text-center text-[12px] leading-5 text-ink-3">
          其他群友暂时不参与本次调查。
        </p>
      ) : (
        <div className="mt-4 space-y-2">
          <button
            onClick={() => ui.getState().set({ wechatView: 'chat', wechatConv: id })}
            className="flex w-full items-center justify-center gap-2 bg-white py-3.5 text-[15px] text-wechat-green active:bg-black/5"
          >
            <MessageCircle size={17} /> 发消息
          </button>
          <button
            onClick={() => {
              if (id === 'lina') {
                ui.getState().set({ wechatView: 'call', callTarget: 'lina' })
                dispatch({ type: 'callLina', payload: {} })
              } else {
                ui.getState().set({ wechatView: 'chat', wechatConv: id })
              }
            }}
            className="flex w-full items-center justify-center gap-2 bg-white py-3.5 text-[15px] text-wechat-green active:bg-black/5"
          >
            <Phone size={16} /> {id === 'lina' ? '音视频通话' : '发消息'}
          </button>
        </div>
      )}
    </div>
  )
}
