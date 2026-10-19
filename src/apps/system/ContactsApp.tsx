import { useEffect, useState } from 'react'
import { ChevronLeft, Phone, PhoneOff, PhoneCall } from 'lucide-react'
import { usePhoneStore } from '../../stores/phoneStore'
import { useChatStore } from '../../stores/chatStore'
import { dispatch } from '../../story/engine'
import { CHAR } from '../../story/characters'
import Avatar from '../../components/Avatar'

const CONTACTS = ['lina', 'tutu', 'nailong', 'dandan', 'bobo', '10086']

/** 电话APP：拨号盘风格联系人 + 拨打莉娜永远无人接听 */
export default function ContactsApp() {
  const [calling, setCalling] = useState<string | null>(null)
  const [sec, setSec] = useState(0)
  const [answered, setAnswered] = useState(false)
  const showToast = usePhoneStore((s) => s.showToast)
  const goHome = usePhoneStore((s) => s.goHome)

  useEffect(() => {
    if (calling === null) return
    setSec(0)
    setAnswered(false)
    const id = setInterval(() => setSec((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [calling])

  const call = (id: string) => {
    setCalling(id)
    if (id === 'lina') dispatch({ type: 'callLina', payload: {} })
  }

  // 拨号计时
  if (calling) {
    const isLina = calling === 'lina'
    const noAnswer = isLina && sec >= 8
    const connected = !isLina && sec >= 4
    const callDur = connected ? Math.max(0, sec - 4) : 0

    return (
      <div className="relative flex h-full flex-col items-center bg-[#26292F] bg-gradient-to-b from-[#26292F] via-[#1B1E24] to-[#121418]">
        <div className="mt-20 flex flex-col items-center">
          <Avatar id={calling} size={96} radius={20} />
          <p className="mt-5 text-[22px] font-semibold text-white">{CHAR[calling]?.name}</p>
          <p className="mt-3 animate-breathe text-[13px] text-white/60">
            {connected
              ? `通话中 ${String(Math.floor(callDur / 60)).padStart(2, '0')}:${String(callDur % 60).padStart(2, '0')}`
              : noAnswer
              ? '对方暂时无法接听，请稍后再拨'
              : '正在呼叫…'}
          </p>
          {connected && (
            <p className="mt-2 text-[11px] text-white/40">
              {calling === '10086' ? '你询问了一些流量卡套餐的事宜' : '你们聊了会儿桌游和跑团'}
            </p>
          )}
        </div>
        <div className="mt-auto mb-24">
          <button
            onClick={() => setCalling(null)}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-danger text-white shadow-lg shadow-danger/40 transition active:scale-90"
          >
            <PhoneOff size={26} />
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col bg-[#F2F2F7]">
      <header className="flex h-14 shrink-0 items-center justify-between bg-white px-4">
        <button onClick={goHome} className="text-[#10AEFF]">
          <ChevronLeft size={22} />
        </button>
        <h1 className="text-[16px] font-semibold text-ink-1">通讯录</h1>
        <span className="w-5" />
      </header>
      <div className="flex-1 overflow-y-auto no-scrollbar">
        <div className="mb-2 px-4 pt-3 text-[12px] text-ink-3">我的名片</div>
        <div className="flex w-full items-center gap-3 bg-white px-4 py-3">
          <Avatar id="me" size={40} radius={20} />
          <span className="flex-1">
            <span className="block text-[15px] font-medium text-ink-1">
              {CHAR.me.name}
            </span>
            <span className="block text-[11px] text-ink-3">本机号码 {CHAR.me.phone}</span>
          </span>
        </div>
        <div className="mb-2 px-4 pt-3 text-[12px] text-ink-3">常用联系人</div>
        {CONTACTS.map((id) => (
          <button
            key={id}
            onClick={() => call(id)}
            className="flex w-full items-center gap-3 border-b border-black/5 bg-white px-4 py-3 text-left active:bg-black/5"
          >
            <Avatar id={id} size={40} radius={20} />
            <span className="flex-1">
              <span className="block text-[15px] font-medium text-ink-1">{CHAR[id]?.name ?? id}</span>
              <span className="block text-[11px] text-ink-3">
                {id === '10086' ? '官方服务热线' : CHAR[id]?.phone ?? '—'}
              </span>
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E8F5E9] text-[#4CAF50]">
              <Phone size={15} />
            </span>
          </button>
        ))}
        <button
          onClick={() => showToast('拨号盘就不做了，直接点联系人吧')}
          className="mt-4 w-full px-4 text-center text-[12px] text-ink-3"
        >
          <PhoneCall size={14} className="mx-auto mb-1" />
          拨号盘（施工中）
        </button>
      </div>
    </div>
  )
}
