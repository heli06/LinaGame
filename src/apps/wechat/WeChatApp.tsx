import { useState } from 'react'
import { MessageCircle, Users, Compass, Smile, Search } from 'lucide-react'
import { useUiStore } from '../../stores/uiStore'
import { useStoryStore, hardRestart } from '../../stores/storyStore'
import { useChatStore } from '../../stores/chatStore'
import { usePhoneStore } from '../../stores/phoneStore'
import { CHAR } from '../../story/characters'
import rewardQR from '../../assets/images/赞赏码.jpg'
import { copyText } from '../../utils/clipboard'
import { isHostedContainer } from '../../utils/env'
import { dispatch } from '../../story/engine'
import Avatar from '../../components/Avatar'
import ChatRoom from './ChatRoom'
import Moments from './Moments'
import MediaViewer from './MediaViewer'
import ChatSearch from './ChatSearch'
import ContactProfile from './ContactProfile'
import OfficialAccount from './OfficialAccount'
import ArticleView from './ArticleView'
import CallScreen from './CallScreen'

type Tab = 'chats' | 'contacts' | 'discover' | 'me'

const CHAT_ORDER = ['group', 'lina', 'tutu', 'official']

export default function WeChatApp() {
  const view = useUiStore((s) => s.wechatView)
  switch (view) {
    case 'chat':
      return <ChatRoom />
    case 'moments':
      return <Moments />
    case 'media':
      return <MediaViewer />
    case 'search':
      return <ChatSearch />
    case 'contactProfile':
      return <ContactProfile />
    case 'official':
      return <OfficialAccount />
    case 'article':
      return <ArticleView />
    case 'call':
      return <CallScreen />
    default:
      return <WeChatHome />
  }
}

function WeChatHome() {
  const [tab, setTab] = useState<Tab>('chats')
  return (
    <div className="flex h-full flex-col bg-[#EDEDED]">
      <div className="relative flex-1 overflow-hidden">
        {tab === 'chats' && <ChatTab />}
        {tab === 'contacts' && <ContactsTab />}
        {tab === 'discover' && <DiscoverTab />}
        {tab === 'me' && <MeTab />}
      </div>
      <nav className="flex h-14 shrink-0 items-stretch border-t border-black/10 bg-[#F7F7F7] pb-1 pt-1.5">
        {(
          [
            { id: 'chats', label: '微鸟', Icon: MessageCircle },
            { id: 'contacts', label: '通讯录', Icon: Users },
            { id: 'discover', label: '发现', Icon: Compass },
            { id: 'me', label: '我', Icon: Smile },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex flex-1 flex-col items-center gap-0.5 pt-0.5 ${
              tab === t.id ? 'text-wechat-green' : 'text-ink-2'
            }`}
          >
            <t.Icon size={22} strokeWidth={tab === t.id ? 2.4 : 1.8} />
            <span className="text-[10px]">{t.label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}

function ChatTab() {
  const ui = useUiStore
  const all = useChatStore((s) => s.msgs)
  const unread = usePhoneStore((s) => s.unread)
  const clearUnread = usePhoneStore((s) => s.clearUnread)
  // 生活号会话在兔兔发来链接（officialLinked）后才出现在列表里
  const officialLinked = useStoryStore((s) => s.flags.includes('officialLinked'))
  const convs = CHAT_ORDER.filter((c) => c !== 'official' || officialLinked)

  const lastOf = (conv: string) => {
    const list = all.filter((m) => m.conv === conv)
    const m = list[list.length - 1]
    if (!m) return { text: '开始聊天吧', time: '' }
    const body =
      m.type === 'image'
        ? '[图片]'
        : m.type === 'link'
          ? `[链接] ${m.link?.title ?? ''}`
          : m.text ?? ''
    return { text: m.type === 'system' ? body : (m.from === 'me' ? '' : '') + body, time: m.time }
  }

  return (
    <div className="h-full overflow-y-auto no-scrollbar">
      <div className="sticky top-0 z-10 bg-[#EDEDED]/95 px-4 pb-2 pt-1.5 backdrop-blur">
        <button
          onClick={() => ui.getState().set({ wechatView: 'search' })}
          className="flex w-full items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-[13px] text-ink-3 active:bg-ink-1/5"
        >
          <Search size={14} />
          搜索聊天记录
        </button>
      </div>
      {convs.map((conv) => {
        const last = lastOf(conv)
        const n = unread[conv] ?? 0
        const pinned = conv === 'group'
        return (
          <button
            key={conv}
            onClick={() => {
              // 生活号不是聊天会话：点击直接进入生活号页面
              if (conv === 'official') {
                ui.getState().set({ wechatView: 'official' })
                return
              }
              clearUnread(conv)
              ui.getState().set({ wechatView: 'chat', wechatConv: conv })
              dispatch({ type: 'openConv', payload: { conv } })
            }}
            className={`flex w-full items-center gap-3 px-4 py-3 text-left transition active:bg-black/5 ${
              pinned ? 'bg-[#E8E8E8]' : 'bg-white'
            } border-b border-black/5`}
          >
            <span className="relative">
              <Avatar id={conv} size={44} />
              {n > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-[10px] font-bold text-white">
                  {n > 99 ? '99+' : n}
                </span>
              )}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-1 text-[15px] font-medium text-ink-1">
                {conv === 'group' ? '堕入阿弗纳斯' : CHAR[conv]?.name}
                {pinned && <span className="rounded-sm bg-ink-3/60 px-1 text-[9px] text-white">置顶</span>}
              </span>
              <span className="block truncate text-[12px] text-ink-3">{last.text}</span>
            </span>
            <span className="shrink-0 self-start pt-0.5 text-[11px] text-ink-3">{last.time}</span>
          </button>
        )
      })}
    </div>
  )
}

function ContactsTab() {
  const ui = useUiStore
  const ids = ['lina', 'tutu', 'nailong', 'dandan', 'bobo']
  return (
    <div className="h-full overflow-y-auto no-scrollbar bg-white">
      {ids.map((id) => (
        <button
          key={id}
          onClick={() => ui.getState().set({ wechatView: 'contactProfile', wechatProfileOf: id })}
          className="flex w-full items-center gap-3 border-b border-black/5 px-4 py-3 text-left active:bg-black/5"
        >
          <Avatar id={id} size={42} />
          <span className="flex-1">
            <span className="block text-[15px] font-medium text-ink-1">{CHAR[id].name}</span>
            <span className="block text-[11px] text-ink-3">
              微鸟号：{id === 'lina' ? 'lina_sqrt13' : id + '_2023'}
            </span>
          </span>
        </button>
      ))}
    </div>
  )
}

function DiscoverTab() {
  const ui = useUiStore
  // 生活号入口同样在兔兔发来链接后才出现，避免过早剧透
  const officialLinked = useStoryStore((s) => s.flags.includes('officialLinked'))
  return (
    <div className="h-full bg-white">
      <button
        onClick={() => {
          ui.getState().set({ wechatView: 'moments' })
          dispatch({ type: 'viewMoments', payload: {} })
        }}
        className="flex w-full items-center gap-3 border-b border-black/5 px-4 py-3.5 text-left active:bg-black/5"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky/20 text-sky">
          <Compass size={18} />
        </span>
        <span className="flex-1 text-[15px] text-ink-1">朋友圈</span>
      </button>
      {officialLinked && (
        <button
          onClick={() => ui.getState().set({ wechatView: 'official' })}
          className="flex w-full items-center gap-3 border-b border-black/5 px-4 py-3.5 text-left active:bg-black/5"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky/15 text-sky">
            <MessageCircle size={18} />
          </span>
          <span className="flex-1 text-[15px] text-ink-1">订阅号 · 音浪科技生活号</span>
        </button>
      )}
    </div>
  )
}

function MeTab() {
  return (
    <div className="h-full overflow-y-auto no-scrollbar bg-[#F2F2F7]">
      <div className="mt-3 flex items-center gap-4 bg-white px-5 py-5">
        <Avatar id="me" size={56} radius={10} />
        <div className="flex-1">
          <p className="text-[18px] font-semibold text-ink-1">雷克萨</p>
          <p className="mt-0.5 text-[12px] text-ink-3">
            微鸟号：{CHAR.me.wechatId}
          </p>
        </div>
      </div>
      <button
        onClick={() => {
          if (confirm('确定要清空存档并重新开始游戏吗？')) hardRestart()
        }}
        className="mt-3 w-full bg-white px-5 py-3.5 text-left text-[15px] text-danger active:bg-black/5"
      >
        重新开始游戏（清空存档）
      </button>
      {!isHostedContainer() && (
        <div className="mt-3 rounded-xl bg-white px-5 py-4">
          <p className="text-[15px] font-semibold text-ink-1">游戏交流群</p>
          <button
            onClick={() => copyText('1109840140', '游戏交流群')}
            className="mt-1 flex items-center gap-1 text-[13px] text-ink-2 active:opacity-60"
          >
            QQ 群号：1109840140
            <span className="text-[11px] text-ink-3">（点击复制）</span>
          </button>
          <p className="mt-3 text-[15px] font-semibold text-ink-1">赞赏作者</p>
          <div className="mt-3 flex justify-center">
            <img src={rewardQR} alt="赞赏码" className="w-60 rounded-lg" />
          </div>
        </div>
      )}
      <p className="py-8 text-center text-[11px] text-ink-3">微鸟 8.0.49</p>
    </div>
  )
}
