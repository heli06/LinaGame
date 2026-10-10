import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeft, Phone, Plus, Mic, SendHorizonal } from 'lucide-react'
import { useUiStore } from '../../stores/uiStore'
import { useChatStore } from '../../stores/chatStore'
import { useStoryStore } from '../../stores/storyStore'
import { usePhoneStore } from '../../stores/phoneStore'
import { senderName } from '../../story/characters'
import { dispatch, playerSend } from '../../story/engine'
import { getPresets } from '../../story/presets'
import { F } from '../../story/flags'
import { TEST_ROUNDS } from '../../story/answers'
import Avatar from '../../components/Avatar'
import { getMedia } from '../../assets/media'
import type { ChatMsg } from '../../story/types'

export default function ChatRoom() {
  const conv = useUiStore((s) => s.wechatConv)
  const scrollTo = useUiStore((s) => s.wechatScrollTo)
  const ui = useUiStore
  const allMsgs = useChatStore((s) => s.msgs)
  const flags = useStoryStore((s) => s.flags)
  const testRound = useStoryStore((s) => s.testRound)
  const queue = useStoryStore((s) => s.queue)
  const [, force] = useState(0)
  const [input, setInput] = useState('')
  const [highlight, setHighlight] = useState<string | null>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const locatedRef = useRef(false)

  const msgs = useMemo(() => allMsgs.filter((m) => m.conv === conv), [allMsgs, conv])
  const presets = useMemo(() => getPresets(conv, flags), [conv, flags])

  // 进入新会话时，重置"已定位"标记
  useEffect(() => {
    locatedRef.current = false
  }, [conv])

  // 自动滚到底部：新消息到达时；但若本次会话已通过搜索定位过则不打断
  useEffect(() => {
    if (scrollTo) {
      locatedRef.current = true
      return
    }
    if (locatedRef.current) return
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [msgs.length, queue.length, scrollTo])

  // 搜索结果点击后，滚动到对应消息并高亮一下，结束后仅清高亮（不滚底）
  useEffect(() => {
    if (!scrollTo) return
    const el = listRef.current?.querySelector<HTMLElement>(`[data-mid="${scrollTo}"]`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      setHighlight(scrollTo)
      const t = setTimeout(() => setHighlight(null), 1800)
      locatedRef.current = true
      ui.getState().set({ wechatScrollTo: null })
      return () => clearTimeout(t)
    }
  }, [scrollTo, msgs.length])

  // 轮询驱动"正在输入"气泡的出现/消失
  useEffect(() => {
    const id = setInterval(() => force((n) => n + 1), 400)
    return () => clearInterval(id)
  }, [])

  const now = Date.now()
  const typingMsg = queue.find(
    (m) => m.conv === conv && m.from !== 'me' && m.from !== 'system' && m.dueAt - now < 6500 && m.dueAt - now > -400 && m.type !== 'system',
  )
  const typing = !!typingMsg

  const last = msgs[msgs.length - 1]
  const testActive =
    conv === 'group' &&
    flags.includes(F.testStarted) &&
    testRound < TEST_ROUNDS.length &&
    last?.from === 'lina' &&
    last.text?.includes('按钮')

  const send = () => {
    const text = input.trim()
    if (!text) return
    playerSend(conv, text)
    setInput('')
  }

  const title = conv === 'group' ? '骰娘保佑我 (6)' : conv === 'official' ? '音浪科技生活号' : senderName(conv, conv)

  return (
    <div className="flex h-full flex-col bg-[#EDEDED]">
      <header className="flex h-14 shrink-0 items-center gap-2 border-b border-black/10 bg-[#EDEDED] px-2">
        <button onClick={() => ui.getState().set({ wechatView: 'list' })} className="p-1 text-ink-1">
          <ChevronLeft size={26} />
        </button>
        <h1 className="flex-1 truncate text-center text-[16px] font-semibold text-ink-1">{title}</h1>
        {conv === 'lina' && (
          <button
            onClick={() => {
              ui.getState().set({ wechatView: 'call', callTarget: 'lina' })
              dispatch({ type: 'callLina', payload: {} })
            }}
            className="p-1.5 text-ink-1"
          >
            <Phone size={20} />
          </button>
        )}
        {conv !== 'lina' && <span className="w-8" />}
      </header>

      <div ref={listRef} className="flex-1 overflow-y-auto no-scrollbar px-3 py-2">
        {msgs.map((m) => (
          <MsgRow key={m.id} msg={m} conv={conv} highlight={highlight === m.id} />
        ))}
        {typing && <TypingBubble from={typingMsg!.from} conv={conv} />}
        {testActive && <TestPanel round={testRound} />}
        <div ref={bottomRef} />
      </div>

      {presets.length > 0 && (
        <div className="flex shrink-0 flex-wrap gap-2 border-t border-black/5 bg-[#F7F7F7] px-3 py-2">
          {presets.map((p, i) => (
            <button
              key={i}
              onClick={() => {
                playerSend(conv, p.text)
                if (p.action) dispatch(p.action)
              }}
              className="max-w-full truncate rounded-full border border-wechat-green/50 bg-white px-3 py-1.5 text-[12px] text-wechat-green shadow-sm transition active:scale-95 active:bg-wechat-green/10"
            >
              {p.text}
            </button>
          ))}
        </div>
      )}

      <div className="flex shrink-0 items-center gap-2 border-t border-black/10 bg-[#F7F7F7] px-3 py-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder="说点什么…"
          className="h-9 flex-1 rounded-lg bg-white px-3 text-[14px] text-ink-1 placeholder:text-ink-3"
        />
        <button onClick={send} className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-ink-2 active:bg-black/10">
          {input.trim() ? <SendHorizonal size={18} className="text-wechat-green" /> : <Plus size={18} />}
        </button>
        <button className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-ink-2 active:bg-black/10">
          <Mic size={18} />
        </button>
      </div>
    </div>
  )
}

/** @提及高亮渲染 */
function AtText({ text }: { text: string }) {
  const parts = text.split(/(@[^\s@，。]+)/g)
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('@') && p.length > 1 ? (
          <span key={i} className="text-[#576B95] font-medium">
            {p}
          </span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  )
}

function MsgRow({ msg, conv, highlight }: { msg: ChatMsg; conv: string; highlight?: boolean }) {
  const ui = useUiStore

  if (msg.type === 'system') {
    return (
      <p data-mid={msg.id} className="my-2 text-center text-[11px] text-ink-3">
        {msg.text}
      </p>
    )
  }

  const mine = msg.from === 'me'

  return (
    <div
      data-mid={msg.id}
      className={`mb-3 flex items-end gap-2 rounded-xl transition-colors ${
        highlight ? 'bg-wechat-green/15 ring-2 ring-wechat-green/70 p-1' : ''
      } ${mine ? 'flex-row-reverse' : ''}`}
    >
      <Avatar id={msg.from} size={36} radius={5} />
      <div className={`max-w-[74%] ${mine ? 'items-end' : 'items-start'} flex flex-col`}>
        {!mine && conv === 'group' && (
          <span className="mb-0.5 px-1 text-[11px] text-ink-3">{senderName(conv, msg.from)}</span>
        )}
        {msg.type === 'text' && (
          <div
            className={`rounded-lg px-3 py-2 text-[14px] leading-5 shadow-sm ${
              mine ? 'bg-[#95EC69] text-ink-1' : 'bg-white text-ink-1'
            }`}
          >
            <AtText text={msg.text ?? ''} />
          </div>
        )}
        {msg.type === 'image' && msg.media && (
          <button
            onClick={() => {
              ui.getState().set({ wechatView: 'media', wechatMedia: msg.media!, wechatMediaBack: 'chat' })
              dispatch({ type: 'mediaView', payload: { media: msg.media } })
            }}
            className="overflow-hidden rounded-lg bg-white shadow-sm transition active:scale-95"
          >
            {(() => {
              const M = getMedia(msg.media!)
              return M ? <M width={170} height={170} /> : null
            })()}
          </button>
        )}
        {msg.type === 'link' && msg.link && (
          <button
            onClick={() => {
              const t = msg.link!.target
              if (t === 'official') ui.getState().set({ wechatView: 'official' })
              else if (t.startsWith('article:'))
                ui.getState().set({ wechatView: 'article', wechatArticle: t.slice(8) })
            }}
            className="w-56 rounded-lg bg-white p-2.5 text-left shadow-sm transition active:scale-95"
          >
            <span className="mb-1.5 block text-[12px] text-ink-3">{msg.link.desc}</span>
            <span className="block text-[13px] font-medium leading-5 text-ink-1">{msg.link.title}</span>
            <span className="mt-1 block text-[11px] text-[#576B95]">查看全文 &gt;</span>
          </button>
        )}
      </div>
    </div>
  )
}

function TypingBubble({ from, conv }: { from: string; conv: string }) {
  const showName = conv === 'group' && from !== 'me'
  return (
    <div className="mb-3 flex items-end gap-2">
      <Avatar id={from} size={36} radius={5} />
      <div className="flex flex-col">
        {showName && (
          <span className="mb-0.5 px-1 text-[11px] text-ink-3">{senderName(conv, from)}</span>
        )}
        <div className="flex items-center gap-1 rounded-lg bg-white px-3 py-2.5 shadow-sm">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-1.5 w-1.5 animate-breathe rounded-full bg-ink-3"
              style={{ animationDelay: `${i * 0.35}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

/** 三轮测试问答面板 */
function TestPanel({ round }: { round: number }) {
  const answer = (value: 'big' | 'small') => {
    playerSend('group', value === 'big' ? '是大按钮！' : '是小按钮！')
    dispatch({ type: 'answerTest', payload: { round, value } })
  }
  return (
    <div className="my-2 flex gap-2 rounded-xl bg-white/70 p-2">
      <button
        onClick={() => answer('big')}
        className="flex-1 rounded-lg bg-wechat-green py-2.5 text-[14px] font-medium text-white transition active:scale-95"
      >
        现在是大按钮
      </button>
      <button
        onClick={() => answer('small')}
        className="flex-1 rounded-lg bg-ink-3 py-2.5 text-[14px] font-medium text-white transition active:scale-95"
      >
        现在是小按钮
      </button>
    </div>
  )
}
