import { useState } from 'react'
import { ChevronLeft, Search, CornerDownLeft } from 'lucide-react'
import { useUiStore } from '../../stores/uiStore'
import { useChatStore, normalize } from '../../stores/chatStore'
import { usePhoneStore } from '../../stores/phoneStore'
import { senderName } from '../../story/characters'
import { dispatch } from '../../story/engine'
import Avatar from '../../components/Avatar'

/** 聊天记录关键词搜索（谜题核心线索入口之一） */
export default function ChatSearch() {
  const ui = useUiStore
  const all = useChatStore((s) => s.msgs)
  const clearUnread = usePhoneStore((s) => s.clearUnread)
  const [kw, setKw] = useState('')
  const [searched, setSearched] = useState(false)

  const q = normalize(kw)
  const results = q
    ? all.filter(
        (m) =>
          (m.conv === 'group' || m.conv === 'lina') &&
          m.type === 'text' &&
          normalize(m.text ?? '').includes(q),
      )
    : []

  const doSearch = () => {
    if (!kw.trim()) return
    setSearched(true)
    dispatch({ type: 'searchChat', payload: { keyword: kw } })
  }

  return (
    <div className="flex h-full flex-col bg-[#EDEDED]">
      <header className="flex h-14 shrink-0 items-center gap-2 px-2">
        <button onClick={() => ui.getState().set({ wechatView: 'list' })} className="p-1 text-ink-1">
          <ChevronLeft size={26} />
        </button>
        <div className="flex flex-1 items-center gap-1.5 rounded-lg bg-white px-3 py-2">
          <Search size={14} className="text-ink-3" />
          <input
            autoFocus
            value={kw}
            onChange={(e) => setKw(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && doSearch()}
            placeholder="搜索聊天记录，如：搬家"
            className="w-full bg-transparent text-[13px] text-ink-1 placeholder:text-ink-3"
          />
          {kw && (
            <button onClick={doSearch} className="text-[#576B95]">
              <CornerDownLeft size={15} />
            </button>
          )}
        </div>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        {!searched && (
          <div className="px-6 pt-14 text-center text-[13px] leading-6 text-ink-3">
            输入关键词搜索历史聊天记录。
            <br />
            有印象的词、她说过的词，都值得试一试。
          </div>
        )}
        {searched && results.length === 0 && (
          <p className="px-6 pt-14 text-center text-[13px] text-ink-3">没有找到相关聊天记录</p>
        )}
        {results.map((m) => (
          <button
            key={m.id}
            onClick={() => {
              clearUnread(m.conv)
              ui.getState().set({ wechatView: 'chat', wechatConv: m.conv, wechatScrollTo: m.id })
            }}
            className="flex w-full items-center gap-3 border-b border-black/5 bg-white px-4 py-3 text-left active:bg-black/5"
          >
            <Avatar id={m.from} size={38} radius={5} />
            <div className="min-w-0 flex-1">
              <p className="text-[13px] text-ink-3">
                {m.conv === 'group' ? '堕入阿弗纳斯 · ' : ''}
                {senderName(m.conv, m.from)} · {m.time}
              </p>
              <p className="mt-0.5 line-clamp-2 text-[14px] leading-5 text-ink-1">{m.text}</p>
            </div>
          </button>
        ))}
        {searched && results.length > 0 && (
          <p className="py-4 text-center text-[11px] text-ink-3">共 {results.length} 条相关记录</p>
        )}
      </div>
    </div>
  )
}
