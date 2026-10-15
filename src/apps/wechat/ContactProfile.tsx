import { ChevronLeft, MessageCircle, Phone } from 'lucide-react'
import { useUiStore } from '../../stores/uiStore'
import { CHAR } from '../../story/characters'
import { dispatch } from '../../story/engine'
import Avatar from '../../components/Avatar'

const SIG: Record<string, string> = {
  lina: '斩尽牛杂！',
  tutu: '想吃姜母鸭了',
  nailong: '我要飞呀飞呀',
  dandan: '💗守💗护💗全💗世💗界💗最💗好💗的💗许💗许💗',
  bobo: '菲比啾比可爱捏',
}

/** 联系人地区（玩家许温泽在北京，其余按设定） */
const REGION: Record<string, string> = {
  me: '北京',
  lina: '浙江 杭州',
  tutu: '浙江 杭州',
  nailong: '江苏 南京',
  dandan: '上海 上海',
  bobo: '上海 上海',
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
          <p className="text-[17px] font-semibold text-ink-1">{c.name}</p>
          <p className="mt-0.5 text-[12px] text-ink-2">昵称：{c.nickname}</p>
          <p className="mt-1 text-[12px] text-ink-2">微鸟号：{id === 'lina' ? 'lina_sqrt13' : id + '_2023'}</p>
          <p className="mt-0.5 text-[12px] text-ink-2">地区：{REGION[id] ?? '浙江 杭州'}</p>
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
            <Phone size={16} />音视频通话
          </button>
        </div>
      )}
    </div>
  )
}
