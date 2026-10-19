import { ChevronLeft, MessageSquare } from 'lucide-react'
import { useUiStore } from '../../stores/uiStore'
import { useChatStore } from '../../stores/chatStore'
import { usePhoneStore } from '../../stores/phoneStore'
import { CONV_NAME } from '../../story/characters'
import { CONV_APP } from '../../story/flags'
import Avatar from '../../components/Avatar'

/** 短信APP：骑手回信、官方通知的送达通道 */
export default function SmsApp() {
  const ui = useUiStore
  const conv = useUiStore((s) => s.smsConv)
  const all = useChatStore((s) => s.msgs)
  const unread = usePhoneStore((s) => s.unread)
  const clearUnread = usePhoneStore((s) => s.clearUnread)

  const smsConvs = [...new Set(all.filter((m) => CONV_APP[m.conv] === 'sms').map((m) => m.conv))]

  // 会话详情
  if (conv) {
    const msgs = all.filter((m) => m.conv === conv)
    return (
      <div className="flex h-full flex-col bg-white">
        <header className="flex h-12 shrink-0 items-center border-b border-black/10 bg-[#F7F7F7] px-2">
          <button
            onClick={() => ui.getState().set({ smsConv: null })}
            className="flex items-center p-1 text-[#10AEFF]"
          >
            <ChevronLeft size={24} />
          </button>
          <h1 className="flex-1 text-center text-[15px] font-semibold text-ink-1">
            {CONV_NAME[conv] ?? conv}
          </h1>
          <span className="w-8" />
        </header>
        <div className="flex-1 space-y-2.5 overflow-y-auto no-scrollbar px-3 py-3">
          {msgs.map((m) => (
            <div key={m.id} className="flex flex-col">
              <p className="mx-auto mb-1 text-[10px] text-ink-3">{m.time}</p>
              <div className={`flex items-start gap-2 ${m.from === 'me' ? 'flex-row-reverse' : ''}`}>
                <Avatar id={m.from} size={32} radius={16} />
                <p
                  className={`max-w-[75%] rounded-xl px-3 py-2 text-[13px] leading-5 ${
                    m.from === 'me' ? 'bg-sky text-white' : 'bg-[#EAEAEA] text-ink-1'
                  }`}
                >
                  {m.text}
                </p>
              </div>
            </div>
          ))}
          <p className="pt-4 text-center text-[10px] text-ink-3">短信不支持回复</p>
        </div>
      </div>
    )
  }

  // 会话列表
  return (
    <div className="flex h-full flex-col bg-[#F2F2F7]">
      <header className="flex h-14 shrink-0 items-center justify-center bg-[#4CAF50] bg-gradient-to-b from-[#4CAF50] to-[#388E3C] text-[16px] font-semibold text-white">
        短信
      </header>
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {smsConvs.length === 0 && (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-ink-3">
            <MessageSquare size={34} />
            <p className="text-[13px]">暂无短信</p>
          </div>
        )}
        {smsConvs.map((c) => {
          const list = all.filter((m) => m.conv === c)
          const last = list[list.length - 1]
          const n = unread[c] ?? 0
          return (
            <button
              key={c}
              onClick={() => {
                clearUnread(c)
                ui.getState().set({ smsConv: c })
              }}
              className="flex w-full items-center gap-3 border-b border-black/5 bg-white px-4 py-3 text-left active:bg-black/5"
            >
              <span className="relative">
                <Avatar id={c} size={40} radius={20} />
                {n > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-[10px] font-bold text-white">
                    {n}
                  </span>
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-medium text-ink-1">{CONV_NAME[c] ?? c}</span>
                <span className="block truncate text-[12px] text-ink-3">{last?.text}</span>
              </span>
              <span className="shrink-0 self-start pt-0.5 text-[11px] text-ink-3">{last?.time}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
