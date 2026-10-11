import { useEffect, useState } from 'react'
import {
  ChevronLeft,
  AudioWaveform,
  Coins,
  Crown,
  Bug,
  Headphones,
  Play,
  Flame,
} from 'lucide-react'
import { useUiStore } from '../../stores/uiStore'
import { useProfileStore } from '../../stores/profileStore'
import { usePhoneStore } from '../../stores/phoneStore'
import { useStoryStore } from '../../stores/storyStore'
import { dispatch } from '../../story/engine'
import { F } from '../../story/flags'
import { CHAR } from '../../story/characters'
import { ShakeAd } from '../../assets/svg/ad'

/** 音浪APP：激励视频赚积分、VIP/SVIP、投诉与专属客服 */
export default function YinlangApp() {
  const view = useUiStore((s) => s.yinlangView)
  switch (view) {
    case 'points':
      return <PointsView />
    case 'reward':
      return <RewardView />
    case 'vip':
      return <VipView />
    case 'feedback':
      return <FeedbackView />
    case 'service':
      return <ServiceView />
    default:
      return <Home />
  }
}

function Head({ title, back }: { title: string; back: () => void }) {
  return (
    <header className="flex h-12 shrink-0 items-center bg-[#181422] px-2 text-white">
      <button onClick={back} className="p-1">
        <ChevronLeft size={24} />
      </button>
      <h1 className="flex-1 text-center text-[15px] font-semibold">{title}</h1>
      <span className="w-8" />
    </header>
  )
}

function Home() {
  const ui = useUiStore
  const cur = useUiStore((s) => s.yinlangView)
  const points = useProfileStore((s) => s.points)
  const vip = useProfileStore((s) => s.vip)
  return (
    <div className="flex h-full flex-col bg-[#12101A] text-white">
      <header className="flex h-14 shrink-0 items-center gap-2 bg-gradient-to-b from-[#241543] to-[#12101A] px-4">
        <AudioWaveform size={22} className="text-[#C026D3]" />
        <p className="text-[18px] font-bold italic">音浪</p>
        <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-white/70">
          {vip === 'svip' ? 'SVIP' : vip === 'vip' ? 'VIP' : '普通账户'}
        </span>
        <span className="ml-auto flex items-center gap-1 text-[13px] text-gold">
          <Coins size={14} /> {points}
        </span>
      </header>
      <div className="flex-1 overflow-y-auto no-scrollbar p-4">
        <div className="mb-3 grid grid-cols-2 gap-3">
          <button
            onClick={() => ui.getState().set({ yinlangView: 'points' })}
            className="rounded-2xl bg-gradient-to-br from-[#C026D3] to-[#7C3AED] p-4 text-left shadow-lg transition active:scale-[0.97]"
          >
            <Flame size={20} />
            <p className="mt-2 text-[15px] font-bold">看激励视频</p>
            <p className="mt-0.5 text-[11px] text-white/75">领积分 · 每次观看 +30</p>
          </button>
          <button
            onClick={() => ui.getState().set({ yinlangView: 'vip' })}
            className="rounded-2xl bg-gradient-to-br from-[#3A2E14] to-[#1E1A0E] p-4 text-left shadow-lg ring-1 ring-gold/40 transition active:scale-[0.97]"
          >
            <Crown size={20} className="text-gold" />
            <p className="mt-2 text-[15px] font-bold text-gold">会员中心</p>
            <p className="mt-0.5 text-[11px] text-white/60">积分兑换体验卡</p>
          </button>
        </div>

        <p className="mb-2 px-1 text-[13px] text-white/50">为你推荐</p>
        <div className="space-y-2">
          {[
            { name: '加班人的深夜电台', meta: '32.6万人正在听 · 你懂的' },
            { name: '跑团BGM：骰声与剑鸣', meta: 'DND桌游歌单 · 5.2万人收藏' },
            { name: '无理数白噪音：根号十三', meta: '学习专注向 · 8.1万人收藏' },
          ].map((s) => (
            <div key={s.name} className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#C026D3] to-[#7C3AED]">
                <Play size={16} className="fill-white text-white" />
              </span>
              <span className="flex-1">
                <span className="block text-[14px] font-medium">{s.name}</span>
                <span className="block text-[11px] text-white/50">{s.meta}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
      <nav className="flex h-14 shrink-0 items-stretch border-t border-white/10 bg-[#181422]">
        {[
          { label: '首页', Icon: AudioWaveform, view: 'home' },
          { label: '反馈', Icon: Bug, view: 'feedback' },
          { label: '客服', Icon: Headphones, view: 'service' },
        ].map((t) => (
          <button
            key={t.label}
            onClick={() => ui.getState().set({ yinlangView: t.view as any })}
            className={`flex flex-1 flex-col items-center gap-0.5 pt-2 ${
              (cur === 'home' && t.view === 'home') || cur === t.view ? 'text-[#C026D3]' : 'text-white/50'
            }`}
          >
            <t.Icon size={20} />
            <span className="text-[10px]">{t.label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}

function PointsView() {
  const ui = useUiStore
  const points = useProfileStore((s) => s.points)
  return (
    <div className="flex h-full flex-col bg-[#12101A] text-white">
      <Head title="积分中心" back={() => ui.getState().set({ yinlangView: 'home' })} />
      <div className="flex-1 p-6">
        <div className="rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#C026D3] p-5 shadow-xl">
          <p className="text-[12px] text-white/70">我的积分</p>
          <p className="mt-1 text-[40px] font-bold leading-none">{points}</p>
          <p className="mt-2 text-[11px] text-white/60">观看激励视频可获得积分，积分可在会员中心兑换体验卡</p>
        </div>
        <button
          onClick={() => ui.getState().set({ yinlangView: 'reward' })}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C026D3] to-[#7C3AED] py-3.5 text-[15px] font-semibold shadow-lg transition active:scale-[0.98]"
        >
          <Flame size={18} /> 观看激励视频 +30积分
        </button>
      </div>
    </div>
  )
}

function RewardView() {
  const ui = useUiStore
  const addPoints = useProfileStore((s) => s.addPoints)
  const showToast = usePhoneStore((s) => s.showToast)
  const [count, setCount] = useState(5)

  useEffect(() => {
    const id = setInterval(() => setCount((c) => Math.max(0, c - 1)), 1000)
    return () => clearInterval(id)
  }, [])

  const claim = () => {
    addPoints(30)
    showToast('积分 +30')
    ui.getState().set({ yinlangView: 'points' })
  }

  return (
    <div className="relative h-full bg-black">
      <div className="flex justify-center bg-[#1a1a1a] pt-6">
        <ShakeAd width={330} height={144} />
      </div>
      <div className="absolute right-2 top-2 flex items-center gap-1">
        {/* 剧情梗：关闭按钮小得离谱 */}
        <span className="rounded bg-black/40 px-1 py-0.5 text-[10px] text-white/60">跳过</span>
        <span
          onClick={claim}
          className="flex h-3.5 w-3.5 cursor-pointer items-center justify-center rounded-full bg-black/50"
        >
          <span className="h-px w-1.5 rotate-45 bg-white/70" />
          <span className="absolute h-px w-1.5 -rotate-45 bg-white/70" />
        </span>
      </div>
      <div className="mt-16 text-center">
        {count > 0 ? (
          <>
            <p className="animate-breathe text-[14px] text-white/70">广告剩余 {count} 秒</p>
            <p className="mt-2 text-[11px] text-white/40">看完这段"摇一摇"，奖励马上到手</p>
          </>
        ) : (
          <button
            onClick={claim}
            className="animate-popIn rounded-full bg-gradient-to-r from-[#C026D3] to-[#7C3AED] px-8 py-3 text-[15px] font-bold text-white shadow-lg active:scale-95"
          >
            领取 +60 积分
          </button>
        )}
      </div>
      <p className="absolute inset-x-0 bottom-6 text-center text-[10px] text-white/30">
        本广告与莉娜正在修复的那个按钮，是同一个世界的悲伤
      </p>
    </div>
  )
}

function VipView() {
  const ui = useUiStore
  const points = useProfileStore((s) => s.points)
  const vip = useProfileStore((s) => s.vip)
  const spendPoints = useProfileStore((s) => s.spendPoints)
  const setVip = useProfileStore((s) => s.setVip)
  const showToast = usePhoneStore((s) => s.showToast)

  const redeem = (level: 'vip' | 'svip', cost: number) => {
    if (!spendPoints(cost)) {
      showToast('积分不足，先去看激励视频吧')
      return
    }
    setVip(level)
    dispatch({ type: 'vipRedeem', payload: { level } })
    showToast(level === 'vip' ? 'VIP体验卡已生效（1天）' : 'SVIP体验卡已生效（1天）')
  }

  return (
    <div className="flex h-full flex-col bg-[#12101A] text-white">
      <Head title="会员中心" back={() => ui.getState().set({ yinlangView: 'home' })} />
      <div className="flex-1 overflow-y-auto no-scrollbar p-4">
        <div className="rounded-2xl bg-gradient-to-r from-[#3A3A3A] to-[#1E1E1E] p-5 ring-1 ring-white/10">
          <p className="text-[13px] font-semibold text-white/80">VIP 一天体验卡</p>
          <p className="mt-1 text-[11px] leading-4 text-white/50">广告加速通道 · 反馈优先处理</p>
          <div className="mt-3 flex items-center justify-between">
            <p className="text-[13px] text-gold">30 积分</p>
            {vip === 'svip' ? (
              <span className="text-[12px] text-white/40">已升级更高等级</span>
            ) : vip === 'vip' ? (
              <span className="text-[12px] text-wechat-green">已生效</span>
            ) : (
              <button
                onClick={() => redeem('vip', 30)}
                className="rounded-full bg-gradient-to-r from-[#E0E0E0] to-[#BDBDB2] px-4 py-1.5 text-[13px] font-bold text-[#333] active:scale-95"
              >
                立即兑换
              </button>
            )}
          </div>
        </div>
        <div className="mt-4 rounded-2xl bg-gradient-to-r from-[#5C4A16] to-[#2A1F08] p-5 ring-1 ring-gold/50 shadow-lg shadow-gold/10">
          <p className="flex items-center gap-1.5 text-[14px] font-bold text-gold">
            <Crown size={15} /> SVIP 一天体验卡
          </p>
          <p className="mt-1 text-[11px] leading-4 text-gold/70">专属客服支持 · 秒级回复 · 荣耀金标</p>
          <div className="mt-3 flex items-center justify-between">
            <p className="text-[13px] text-gold">60 积分</p>
            {vip === 'svip' ? (
              <span className="text-[12px] font-bold text-gold">SVIP 已生效</span>
            ) : (
              <button
                onClick={() => redeem('svip', 60)}
                className="rounded-full bg-gradient-to-r from-[#FFC300] to-[#B8860B] px-4 py-1.5 text-[13px] font-bold text-[#1E1E1E] active:scale-95"
              >
                立即兑换
              </button>
            )}
          </div>
        </div>
        <p className="mt-6 px-2 text-[11px] leading-5 text-white/40">
          当前积分：{points} · 每观看一次激励视频可获得 30 积分
        </p>
      </div>
    </div>
  )
}

function FeedbackView() {
  const ui = useUiStore
  const showToast = usePhoneStore((s) => s.showToast)
  const [type, setType] = useState('功能BUG')
  const [desc, setDesc] = useState('')
  const [sent, setSent] = useState(false)

  const submit = () => {
    if (desc.trim().length < 4) {
      showToast('请描述一下具体问题')
      return
    }
    useProfileStore.getState().pushFeedback('me', `【${type}】${desc.trim()}`)
    dispatch({ type: 'complaintSubmit', payload: { type, desc } })
    setSent(true)
    showToast('反馈已提交')
    ui.getState().set({ yinlangView: 'service' })
  }

  return (
    <div className="flex h-full flex-col bg-[#12101A] text-white">
      <Head title="意见反馈 · BUG通道" back={() => ui.getState().set({ yinlangView: 'home' })} />
      <div className="flex-1 overflow-y-auto no-scrollbar p-4">
        <p className="mb-2 text-[13px] text-white/60">问题类型</p>
        <div className="mb-4 flex gap-2">
          {['功能BUG', '体验问题', '内容建议'].map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`rounded-full px-3.5 py-1.5 text-[13px] transition ${
                type === t ? 'bg-[#C026D3] font-semibold' : 'bg-white/10 text-white/70'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <p className="mb-2 text-[13px] text-white/60">问题描述</p>
        <textarea
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="例如：开屏广告的关闭按钮太小了，根本点不到！"
          rows={4}
          className="mb-4 w-full resize-none rounded-xl bg-white/10 p-3 text-[14px] leading-6 text-white placeholder:text-white/30"
        />
        <button
          onClick={submit}
          disabled={sent}
          className="w-full rounded-full bg-gradient-to-r from-[#C026D3] to-[#7C3AED] py-3 text-[15px] font-semibold disabled:opacity-40"
        >
          {sent ? '反馈已提交' : '提交反馈'}
        </button>
      </div>
    </div>
  )
}

function ServiceView() {
  const ui = useUiStore
  const feedback = useProfileStore((s) => s.feedback)
  const flags = useStoryStore((s) => s.flags)
  const showToast = usePhoneStore((s) => s.showToast)
  const [phone, setPhone] = useState('')
  const [wx, setWx] = useState('')
  const connected = flags.includes(F.serviceConnected)
  const given = flags.includes(F.contactGiven)

  /** 像微信预设选项一样，点一下把玩家自己的联系方式带入输入框 */
  const autoFill = () => {
    setPhone(CHAR.me.phone ?? '')
    setWx(CHAR.me.nickname ?? '')
  }

  const giveContact = () => {
    // 手机号或微鸟号只需填写其一即可
    if (phone.trim().length < 5 && wx.trim().length < 2) {
      showToast('请至少填写手机号或微鸟号之一')
      return
    }
    useProfileStore.getState().setContact(phone.trim(), wx.trim())
    const parts = [
      phone.trim() && `手机号：${phone.trim()}`,
      wx.trim() && `微鸟号：${wx.trim()}`,
    ].filter(Boolean)
    useProfileStore.getState().pushFeedback('me', parts.join('  '))
    dispatch({ type: 'contactSubmit', payload: { phone, wx } })
  }

  return (
    <div className="flex h-full flex-col bg-[#12101A] text-white">
      <Head title="专属客服" back={() => ui.getState().set({ yinlangView: 'home' })} />
      <div className="flex-1 space-y-2.5 overflow-y-auto no-scrollbar p-4">
        {feedback.length === 0 && (
          <p className="pt-14 text-center text-[13px] text-white/40">暂无会话 · 可在"反馈"页面发起投诉</p>
        )}
        {feedback.map((m, i) => (
          <div key={i} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
            <p
              className={`max-w-[80%] rounded-xl px-3.5 py-2.5 text-[13px] leading-5 ${
                m.from === 'me' ? 'bg-[#7C3AED]' : 'bg-white/10'
              }`}
            >
              {m.text}
            </p>
          </div>
        ))}
        {connected && !given && (
          <div className="rounded-xl bg-white/10 p-3.5">
            <p className="mb-2 text-[12px] text-gold">专属客服正在等待您的联系方式：</p>
            <button
              onClick={autoFill}
              className="mb-3 w-full rounded-full bg-[#7C3AED]/20 px-3 py-2 text-left text-[13px] text-[#C4B5FD] ring-1 ring-[#7C3AED]/40 active:scale-[0.98]"
            >
              点此自动填写我的联系方式（手机号 / 微鸟号）
            </button>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="手机号"
              className="mb-2 h-10 w-full rounded-lg bg-black/40 px-3 text-[14px] text-white placeholder:text-white/30"
            />
            <input
              value={wx}
              onChange={(e) => setWx(e.target.value)}
              placeholder="微鸟号"
              className="mb-3 h-10 w-full rounded-lg bg-black/40 px-3 text-[14px] text-white placeholder:text-white/30"
            />
            <button
              onClick={giveContact}
              className="w-full rounded-full bg-gradient-to-r from-[#FFC300] to-[#B8860B] py-2.5 text-[14px] font-bold text-[#1E1E1E] active:scale-[0.98]"
            >
              发送给专属客服
            </button>
          </div>
        )}
      </div>
      <p className="pb-4 text-center text-[10px] text-white/30">音浪客服</p>
    </div>
  )
}
