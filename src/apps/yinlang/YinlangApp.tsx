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
  Plus,
} from 'lucide-react'
import { useUiStore } from '../../stores/uiStore'
import { useProfileStore, type VipLevel } from '../../stores/profileStore'
import { usePhoneStore } from '../../stores/phoneStore'
import { useStoryStore } from '../../stores/storyStore'
import { dispatch } from '../../story/engine'
import { F } from '../../story/flags'
import { CHAR } from '../../story/characters'
import { PerfumeAd, TaobaoAd } from '../../assets/svg/ad'
import wallpaperImg from '../../assets/images/Lolita莉娜在工位加班图.jpg'
import { isYinlangUnlocked } from '../../utils/unlock'
import { isIqiyiContainer, playRewardAd } from '../../utils/rewardAd'

/** 三档账号皮肤：普通(暗紫) → VIP(宝蓝) → SVIP(黑金流光)，等级越高越华丽 */
const SKINS = {
  none: {
    page: 'bg-[#12101A]',
    head: 'bg-[#241543] bg-gradient-to-b from-[#241543] to-[#12101A]',
    bar: 'bg-[#181422]',
    card: 'bg-[#C026D3] bg-gradient-to-br from-[#C026D3] to-[#7C3AED]',
    btn: 'bg-[#C026D3] bg-gradient-to-r from-[#C026D3] to-[#7C3AED]',
    chipActive: 'bg-[#C026D3] font-semibold',
    accent: 'text-[#C026D3]',
    soft: 'bg-[#7C3AED]/20 text-[#C4B5FD] ring-[#7C3AED]/40',
    bubble: 'bg-[#7C3AED]',
  },
  vip: {
    page: 'bg-[#0A1226]',
    head: 'bg-[#16294F] bg-gradient-to-b from-[#16294F] to-[#0A1226]',
    bar: 'bg-[#0E1B36]',
    card: 'bg-[#2563EB] bg-gradient-to-br from-[#2563EB] to-[#1E40AF]',
    btn: 'bg-[#3B82F6] bg-gradient-to-r from-[#3B82F6] to-[#1D4ED8]',
    chipActive: 'bg-[#2563EB] font-semibold',
    accent: 'text-[#60A5FA]',
    soft: 'bg-[#2563EB]/20 text-[#93C5FD] ring-[#3B82F6]/40',
    bubble: 'bg-[#2563EB]',
  },
  svip: {
    page: 'bg-[#0D0A03]',
    head: 'bg-[#2A1F08] bg-gradient-to-b from-[#2A1F08] to-[#0D0A03]',
    bar: 'bg-[#171106]',
    card: 'bg-[#4A3608] bg-gradient-to-br from-[#4A3608] to-[#191307] ring-1 ring-gold/60 shadow-[0_0_18px_rgba(255,195,0,0.28)]',
    btn: 'bg-[#FFC300] bg-gradient-to-r from-[#FFC300] to-[#B8860B]',
    chipActive: 'bg-[#FFC300] bg-gradient-to-r from-[#FFC300] to-[#B8860B] font-semibold text-[#1E1E1E]',
    accent: 'text-gold',
    soft: 'bg-gold/15 text-gold ring-gold/40',
    bubble: 'bg-[#FFC300] bg-gradient-to-r from-[#FFC300] to-[#B8860B] text-[#1E1E1E]',
  },
} as const

type Skin = (typeof SKINS)[keyof typeof SKINS]

/** 当前账号等级对应的皮肤（兑换体验卡/切换账号后自动变化） */
function useSkin(): Skin {
  const vip = useProfileStore((s) => s.vip)
  return SKINS[vip]
}

/** 音浪APP：激励视频赚积分、VIP/SVIP、投诉与专属客服 */
export default function YinlangApp() {
  const view = useUiStore((s) => s.yinlangView)
  // 每次重新进入音浪APP都先出开屏摇一摇广告，结束后才展示APP页面；直达口令下跳过
  const [splash, setSplash] = useState(!isYinlangUnlocked())
  if (splash) return <SplashAd onDone={() => setSplash(false)} />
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
    case 'account':
      return <AccountView />
    default:
      return <Home />
  }
}

function Head({ title, back }: { title: string; back: () => void }) {
  const skin = useSkin()
  return (
    <header className={`flex h-12 shrink-0 items-center px-2 text-white ${skin.bar}`}>
      <button onClick={back} className="p-1">
        <ChevronLeft size={24} />
      </button>
      <h1 className="flex-1 text-center text-[15px] font-semibold">{title}</h1>
      <span className="w-8" />
    </header>
  )
}

/** 开屏广告：每次进入音浪APP先出现，倒计时结束或点"跳过"后才进入APP。
 *  跳过按钮故意做得极小、几乎看不清、难以点中；点到广告则自动跳转淘了个宝。 */
function SplashAd({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(5)
  const [adBusy, setAdBusy] = useState(false)
  const openApp = usePhoneStore((s) => s.openApp)
  const showToast = usePhoneStore((s) => s.showToast)
  const toTaobao = () => openApp('taobao')
  // 爱奇艺容器：点开屏广告改为看激励广告，看完（1001）直接跳过开屏进入音浪（不再跳假淘宝）；
  // 其他环境保持原有剧情行为——点广告跳淘了个宝。
  const onAdClick = async () => {
    if (adBusy) return
    if (!isIqiyiContainer()) {
      toTaobao()
      return
    }
    setAdBusy(true)
    const result = await playRewardAd()
    setAdBusy(false)
    if (result.ok) {
      onDone()
      return
    }
    showToast(result.message ? `广告未完成：${result.message}` : '广告未完成，请重试')
  }
  const big = useStoryStore((s) => s.flags.includes(F.skipBig))
  useEffect(() => {
    if (count <= 0) {
      onDone()
      return
    }
    const id = setTimeout(() => setCount((c) => c - 1), 1000)
    return () => clearTimeout(id)
  }, [count, onDone])
  return (
    <div
      onClick={onAdClick}
      className="relative flex h-full w-full cursor-pointer flex-col items-center justify-center bg-[#0b0b0b] bg-gradient-to-b from-[#0b0b0b] to-black"
    >
      <TaobaoAd width={330} height={200} />
      <p className="mt-8 text-[14px] font-semibold text-white/80">双11提前购 · 全场5折起</p>
      <p className="mt-3 text-[12px] text-white/70">广告 {count} 秒后进入音浪</p>
      {/* 跳过按钮尺寸由 skipBig 控制：测试中莉娜会切换配置 */}
      {big ? (
        <button
          onClick={(e) => {
            e.stopPropagation()
            onDone()
          }}
          className="absolute right-3 top-3 rounded bg-white/90 px-3 py-1.5 text-[13px] font-semibold text-black shadow"
          aria-label="跳过"
        >
          跳过
        </button>
      ) : (
        <button
          onClick={(e) => {
            e.stopPropagation()
            onDone()
          }}
          className="absolute right-1.5 top-1.5 select-none rounded bg-black/30 px-1 py-0.5 text-[7px] leading-none text-white/45"
          aria-label="跳过"
        >
          跳过
        </button>
      )}
      <p className="absolute inset-x-0 bottom-6 text-center text-[10px] text-white/25">广告 · 淘了个宝</p>
    </div>
  )
}

const HOT = [
  { title: '晚风踩碎了月光', artist: '林雾野', heat: '2.3亿次播放' },
  { title: '凌晨四点的便利店', artist: '苏白', heat: '1.9亿次播放' },
  { title: '电子羊会梦见草原吗', artist: '像素旅人', heat: '1.7亿次播放' },
  { title: '第99封未寄信', artist: '少女乐队', heat: '1.4亿次播放' },
  { title: '多巴胺骗局', artist: '周既明', heat: '1.1亿次播放' },
  { title: '把心跳调成静音', artist: '阿喻', heat: '9800万次播放' },
] as const

function Home() {
  const ui = useUiStore
  const cur = useUiStore((s) => s.yinlangView)
  const points = useProfileStore((s) => s.points)
  const vip = useProfileStore((s) => s.vip)
  const account = useProfileStore(
    (s) => s.accounts.find((a) => a.id === s.currentAccountId) ?? s.accounts[0],
  )
  const skin = useSkin()
  return (
    <div className={`flex h-full flex-col text-white ${skin.page}`}>
      <header className={`flex h-14 shrink-0 items-center gap-2 px-4 ${skin.head}`}>
        <AudioWaveform size={22} className={skin.accent} />
        <p className="text-[18px] font-bold italic">音浪</p>
        <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-white/70">
          {vip === 'svip' ? 'SVIP' : vip === 'vip' ? 'VIP' : '普通账户'}
        </span>
        <span className="ml-auto flex items-center gap-1 text-[13px] text-gold">
          <Coins size={14} /> {points}
        </span>
        {/* 账号头像入口：点击进入切换账号 */}
        <button
          onClick={() => ui.getState().set({ yinlangView: 'account' })}
          className="ml-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[12px] font-bold text-white ring-1 ring-white/30 transition active:scale-95"
          style={{ background: account?.color }}
        >
          {account?.name.slice(0, 1)}
        </button>
      </header>
      <div className="flex-1 overflow-y-auto no-scrollbar p-4">
        <div className="mb-3 grid grid-cols-2 gap-3">
          <button
            onClick={() => ui.getState().set({ yinlangView: 'points' })}
            className={`rounded-2xl p-4 text-left shadow-lg transition active:scale-[0.97] ${skin.card}`}
          >
            <Flame size={20} />
            <p className="mt-2 text-[15px] font-bold">看激励视频</p>
            <p className="mt-0.5 text-[11px] text-white/75">领积分 · 每次观看 +30</p>
          </button>
          <button
            onClick={() => ui.getState().set({ yinlangView: 'vip' })}
            className="rounded-2xl bg-[#3A2E14] bg-gradient-to-br from-[#3A2E14] to-[#1E1A0E] p-4 text-left shadow-lg ring-1 ring-gold/40 transition active:scale-[0.97]"
          >
            <Crown size={20} className="text-gold" />
            <p className="mt-2 text-[15px] font-bold text-gold">会员中心</p>
            <p className="mt-0.5 text-[11px] text-white/60">积分兑换体验卡</p>
          </button>
        </div>

        <p className="mb-2 mt-5 px-1 text-[13px] text-white/50">为你推荐</p>
        <div className="space-y-2">
          {[
            { name: '加班人的深夜电台', meta: '32.6万人正在听 · 你懂的' },
            { name: '跑团BGM：骰声与剑鸣', meta: 'DND桌游歌单 · 5.2万人收藏' },
            { name: '白噪音：一夜好梦', meta: '助眠向 · 8.1万人收藏' },
          ].map((s) => (
            <div key={s.name} className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3">
              <span className={`flex h-10 w-10 items-center justify-center rounded-full ${skin.card}`}>
                <Play size={16} className="fill-white text-white" />
              </span>
              <span className="flex-1">
                <span className="block text-[14px] font-medium">{s.name}</span>
                <span className="block text-[11px] text-white/50">{s.meta}</span>
              </span>
            </div>
          ))}
        </div>

        <p className="mb-2 px-1 text-[13px] text-white/50">近期热榜</p>
        <div className="space-y-1.5">
          {HOT.map((h, i) => (
            <div key={h.title} className="flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2.5">
              <span
                className={`w-5 shrink-0 text-center text-[15px] font-bold ${
                  i === 0 ? 'text-[#FF4D4F]' : i === 1 ? 'text-[#FF9F1C]' : i === 2 ? 'text-[#FFC300]' : 'text-white/40'
                }`}
              >
                {i + 1}
              </span>
              <span className="flex-1">
                <span className="block text-[14px] font-medium text-white/90">{h.title}</span>
                <span className="block text-[11px] text-white/50">{h.artist} · {h.heat}</span>
              </span>
              <Play size={14} className="shrink-0 text-white/40" />
            </div>
          ))}
        </div>
      </div>
      <nav className={`flex h-14 shrink-0 items-stretch border-t border-white/10 ${skin.bar}`}>
        {[
          { label: '首页', Icon: AudioWaveform, view: 'home' },
          { label: '反馈', Icon: Bug, view: 'feedback' },
          { label: '客服', Icon: Headphones, view: 'service' },
        ].map((t) => (
          <button
            key={t.label}
            onClick={() => ui.getState().set({ yinlangView: t.view as any })}
            className={`flex flex-1 flex-col items-center gap-0.5 pt-2 ${
              (cur === 'home' && t.view === 'home') || cur === t.view ? skin.accent : 'text-white/50'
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

const GOODS = [
  { id: 'brush', name: '牙刷牙膏套装', emoji: '🪥', cost: 50, soldOut: true },
  { id: 'pizza', name: '达美茵披萨优惠券', emoji: '🍕', cost: 80, soldOut: true },
  { id: 'iphone', name: '苹果手机抽奖', emoji: '📱', cost: 200, soldOut: true },
  { id: 'wallpaper', name: '明星桌面壁纸', emoji: '🖼️', cost: 90, soldOut: false },
] as const

type Good = (typeof GOODS)[number]

function PointsView() {
  const ui = useUiStore
  const points = useProfileStore((s) => s.points)
  const spendPoints = useProfileStore((s) => s.spendPoints)
  const showToast = usePhoneStore((s) => s.showToast)
  const skin = useSkin()
  const owned = useStoryStore((s) => s.flags.includes(F.eggWallpaper))
  const addFlags = useStoryStore((s) => s.addFlags)
  const [preview, setPreview] = useState(false)

  const redeem = (g: Good) => {
    if (g.soldOut) {
      showToast('已抢光，试试其他商品吧')
      return
    }
    if (g.id === 'wallpaper') {
      // 已收藏过就免费再看一次，避免重复扣积分
      if (owned) {
        setPreview(true)
        return
      }
      if (!spendPoints(g.cost)) {
        showToast('积分不足，先去看激励视频吧')
        return
      }
      addFlags([F.eggWallpaper])
      setPreview(true)
    }
  }

  return (
    <div className={`relative flex h-full flex-col text-white ${skin.page}`}>
      <Head title="积分中心" back={() => ui.getState().set({ yinlangView: 'home' })} />
      <div className="flex-1 overflow-y-auto no-scrollbar p-6">
        <div className={`rounded-2xl p-5 shadow-xl ${skin.card}`}>
          <p className="text-[12px] text-white/70">我的积分</p>
          <p className="mt-1 text-[40px] font-bold leading-none">{points}</p>
          <p className="mt-2 text-[11px] text-white/60">积分可兑换以下商品，也可在会员中心兑换体验卡</p>
        </div>
        <button
          onClick={() => ui.getState().set({ yinlangView: 'reward' })}
          className={`mt-5 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-[15px] font-semibold shadow-lg transition active:scale-[0.98] ${skin.btn}`}
        >
          <Flame size={18} /> 观看激励视频 +30积分
        </button>

        <div className="mt-6">
          <p className="mb-2 text-[13px] font-semibold text-white/80">积分兑换商城</p>
          <div className="space-y-2">
            {GOODS.map((g) => (
              <div key={g.id} className="flex items-center gap-3 rounded-xl bg-white/10 px-3 py-2.5">
                <span className="text-2xl">{g.emoji}</span>
                <span className="flex-1">
                  <span className="block text-[14px] font-medium text-white/90">{g.name}</span>
                  <span className="block text-[11px] text-white/50">{g.cost} 积分</span>
                </span>
                <button
                  onClick={() => redeem(g)}
                  className="rounded-full bg-[#C026D3] bg-gradient-to-r from-[#C026D3] to-[#7C3AED] px-4 py-1.5 text-[13px] font-semibold text-white transition active:scale-95"
                >
                  {g.id === 'wallpaper' && owned ? '查看' : '兑换'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {preview && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-5 bg-black/90 px-6 py-8">
          <img
            src={wallpaperImg}
            alt="莉娜在工位加班的样子"
            className="max-h-[52vh] w-auto rounded-2xl object-contain shadow-2xl ring-1 ring-white/15"
          />
          <div className="space-y-1 text-center text-[13px] leading-6 text-white/85">
            <p className="text-[14px] font-semibold text-white">被你发现了。</p>
            <p>这张本来是废案，莉娜在工位加班的样子。</p>
            <p>谢谢你陪她走到这儿。</p>
            <p className="text-white/55">别真的设成桌面哦，莉娜会不好意思的~</p>
          </div>
          <button
            onClick={() => setPreview(false)}
            className="w-full max-w-[260px] rounded-full bg-white/15 py-3 text-[14px] font-semibold text-white transition active:scale-[0.98]"
          >
            收下壁纸
          </button>
        </div>
      )}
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

  // 点 × 或跳过：放弃观看，不发放积分，仅返回积分页
  const closeAd = () => {
    ui.getState().set({ yinlangView: 'points' })
  }

  return (
    <div className="relative flex h-full flex-col items-center justify-center bg-black">
      <div className="bg-[#1a1a1a] p-4">
        <PerfumeAd width={330} height={144} />
      </div>
      <div className="absolute right-2 top-2 flex items-center gap-1">
        {/* 剧情梗：关闭按钮小得离谱 */}
        <span
          onClick={closeAd}
          className="cursor-pointer rounded bg-black/40 px-1 py-0.5 text-[10px] text-white/60"
        >
          跳过
        </span>
        <span
          onClick={closeAd}
          className="flex h-3.5 w-3.5 cursor-pointer items-center justify-center rounded-full bg-black/50"
        >
          <span className="h-px w-1.5 rotate-45 bg-white/70" />
          <span className="absolute h-px w-1.5 -rotate-45 bg-white/70" />
        </span>
      </div>
      <div className="mt-10 text-center">
        {count > 0 ? (
          <>
            <p className="animate-breathe text-[14px] text-white/70">广告剩余 {count} 秒</p>
            <p className="mt-2 text-[11px] text-white/40">看完这段广告，奖励马上到手</p>
          </>
        ) : (
          <button
            onClick={claim}
            className="animate-popIn rounded-full bg-[#C026D3] bg-gradient-to-r from-[#C026D3] to-[#7C3AED] px-8 py-3 text-[15px] font-bold text-white shadow-lg active:scale-95"
          >
            领取 +30 积分
          </button>
        )}
      </div>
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
    <div className={`flex h-full flex-col text-white ${useSkin().page}`}>
      <Head title="会员中心" back={() => ui.getState().set({ yinlangView: 'home' })} />
      <div className="flex-1 overflow-y-auto no-scrollbar p-4">
        <div className="rounded-2xl bg-[#3A3A3A] bg-gradient-to-r from-[#3A3A3A] to-[#1E1E1E] p-5 ring-1 ring-white/10">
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
                className="rounded-full bg-[#E0E0E0] bg-gradient-to-r from-[#E0E0E0] to-[#BDBDB2] px-4 py-1.5 text-[13px] font-bold text-[#333] active:scale-95"
              >
                立即兑换
              </button>
            )}
          </div>
        </div>
        <div className="mt-4 rounded-2xl bg-[#5C4A16] bg-gradient-to-r from-[#5C4A16] to-[#2A1F08] p-5 ring-1 ring-gold/50 shadow-lg shadow-gold/10">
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
                className="rounded-full bg-[#FFC300] bg-gradient-to-r from-[#FFC300] to-[#B8860B] px-4 py-1.5 text-[13px] font-bold text-[#1E1E1E] active:scale-95"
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
    if (desc.trim().length < 1) {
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
    <div className={`flex h-full flex-col text-white ${useSkin().page}`}>
      <Head title="意见反馈 · BUG通道" back={() => ui.getState().set({ yinlangView: 'home' })} />
      <div className="flex-1 overflow-y-auto no-scrollbar p-4">
        <p className="mb-2 text-[13px] text-white/60">问题类型</p>
        <div className="mb-4 flex gap-2">
          {['功能BUG', '体验问题', '内容建议'].map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`rounded-full px-3.5 py-1.5 text-[13px] transition ${
                type === t ? useSkin().chipActive : 'bg-white/10 text-white/70'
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
          placeholder="您的建议是我们前进的动力"
          rows={4}
          className="mb-4 w-full resize-none rounded-xl bg-white/10 p-3 text-[14px] leading-6 text-white placeholder:text-white/30"
        />
        <button
          onClick={submit}
          disabled={sent}
          className={`w-full rounded-full py-3 text-[15px] font-semibold disabled:opacity-40 ${useSkin().btn}`}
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
  const complained = flags.includes(F.complaintSent)
  const given = flags.includes(F.contactGiven)

  /** 像微鸟预设选项一样，点一下把玩家自己的联系方式带入输入框 */
  const autoFill = () => {
    setPhone(CHAR.me.phone ?? '')
    setWx(CHAR.me.wechatId ?? '')
  }

  const giveContact = () => {
    const p = phone.trim()
    const w = wx.trim()
    // 手机号或微鸟号只需填写其一即可
    if (p.length < 5 && w.length < 2) {
      showToast('请至少填写手机号或微鸟号之一')
      return
    }
    // 校验：填了的字段必须和本人真实联系方式一致，否则技术人员联系不上
    const phoneOk = p.length === 0 || p === (CHAR.me.phone ?? '')
    const wxOk = w.length === 0 || w === (CHAR.me.wechatId ?? '')
    if (!phoneOk || !wxOk) {
      // 输错 → 客服请求重新确认，不清空 given 标志，重新出填写框
      useProfileStore.getState().pushFeedback(
        'bot',
        '我们技术人员联系不上您，麻烦您再确认下联系方式呢',
      )
      setPhone('')
      setWx('')
      return
    }
    useProfileStore.getState().setContact(p, w)
    const parts = [
      p && `手机号：${p}`,
      w && `微鸟号：${w}`,
    ].filter(Boolean)
    useProfileStore.getState().pushFeedback('me', parts.join('  '))
    dispatch({ type: 'contactSubmit', payload: { phone: p, wx: w } })
  }

  return (
    <div className={`flex h-full flex-col text-white ${useSkin().page}`}>
      <Head title="专属客服" back={() => ui.getState().set({ yinlangView: 'home' })} />
      <div className="flex-1 space-y-2.5 overflow-y-auto no-scrollbar p-4">
        {feedback.length === 0 && (
          <p className="pt-14 text-center text-[13px] text-white/40">暂无会话 · 可在"反馈"页面发起投诉</p>
        )}
        {feedback.map((m, i) => (
          <div key={i} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
            <p
              className={`max-w-[80%] rounded-xl px-3.5 py-2.5 text-[13px] leading-5 ${
                m.from === 'me' ? useSkin().bubble : 'bg-white/10'
              }`}
            >
              {m.text}
            </p>
          </div>
        ))}
        {connected && complained && !given && (
          <div className="rounded-xl bg-white/10 p-3.5">
            <p className="mb-2 text-[12px] text-gold">专属客服正在等待您的联系方式：</p>
            <button
              onClick={autoFill}
              className={`mb-3 w-full rounded-full px-3 py-2 text-left text-[13px] ring-1 active:scale-[0.98] ${useSkin().soft}`}
            >
              点此自动填写联系方式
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
              className="w-full rounded-full bg-[#FFC300] bg-gradient-to-r from-[#FFC300] to-[#B8860B] py-2.5 text-[14px] font-bold text-[#1E1E1E] active:scale-[0.98]"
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

/** 手机号脱敏展示：前3 + 后4 */
function maskPhone(p: string) {
  return `${p.slice(0, 3)} • • • • ${p.slice(-4)}`
}

/** 账号等级徽章 */
function LevelBadge({ level }: { level: VipLevel }) {
  if (level === 'svip')
    return (
      <span className="rounded-sm bg-[#FFC300] bg-gradient-to-r from-[#FFC300] to-[#B8860B] px-1.5 py-px text-[10px] font-bold text-[#1E1E1E]">
        SVIP
      </span>
    )
  if (level === 'vip')
    return (
      <span className="rounded-sm bg-[#2A2A2A] px-1.5 py-px text-[10px] font-bold text-gold ring-1 ring-gold/50">
        VIP
      </span>
    )
  return <span className="rounded-sm bg-black/5 px-1.5 py-px text-[10px] text-ink-3">普通</span>
}

/** 切换账号页（浅色系统页风格）：许温泽默认自动登录，另需通过"添加账号"输入手机号+密码加入 */
function AccountView() {
  const ui = useUiStore
  const showToast = usePhoneStore((s) => s.showToast)
  const accounts = useProfileStore((s) => s.accounts)
  const currentId = useProfileStore((s) => s.currentAccountId)
  const switchAccount = useProfileStore((s) => s.switchAccount)
  const addAccount = useProfileStore((s) => s.addAccount)
  const [adding, setAdding] = useState(false)
  const [newPhone, setNewPhone] = useState('')
  const [newPwd, setNewPwd] = useState('')
  const full = accounts.length >= 3

  const pick = (id: string) => {
    if (id === currentId) return
    switchAccount(id)
    const acc = accounts.find((a) => a.id === id)
    showToast(`已切换至「${acc?.name}」`)
  }

  const submitAdd = () => {
    const res = addAccount(newPhone.trim(), newPwd.trim())
    showToast(res.msg)
    if (res.ok) {
      setAdding(false)
      setNewPhone('')
      setNewPwd('')
    }
  }

  return (
    <div className="flex h-full flex-col bg-[#F2F2F7] text-ink-1">
      <header className="flex h-12 shrink-0 items-center bg-white px-2 shadow-sm">
        <button onClick={() => ui.getState().set({ yinlangView: 'home' })} className="p-1">
          <ChevronLeft size={24} />
        </button>
        <h1 className="flex-1 text-center text-[15px] font-semibold">切换账号</h1>
        <button
          onClick={() => showToast('支持至多3个账号间切换')}
          className="w-10 pr-1 text-right text-[14px] text-ink-1"
        >
          管理
        </button>
      </header>
      <div className="flex-1 overflow-y-auto no-scrollbar">
        <div className="mt-2 bg-white px-4">
          {accounts.map((a) => (
            <button
              key={a.id}
              onClick={() => pick(a.id)}
              className="flex w-full items-center gap-3 border-b border-black/5 py-3.5 text-left last:border-0"
            >
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[16px] font-bold text-white"
                style={{ background: a.color }}
              >
                {a.name.slice(0, 1)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5">
                  <span className="truncate text-[15px] font-medium">{a.name}</span>
                  <LevelBadge level={a.level} />
                  {a.id === currentId && <span className="shrink-0 text-[12px] text-[#FF2442]">当前登录</span>}
                </span>
                <span className="mt-0.5 block text-[12px] text-ink-3">{maskPhone(a.phone)}</span>
              </span>
            </button>
          ))}
          {adding ? (
            <div className="border-b border-black/5 py-3.5">
              <input
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value)}
                placeholder="手机号"
                className="mb-2 h-10 w-full rounded-lg bg-black/5 px-3 text-[14px] text-ink-1 placeholder:text-ink-3"
              />
              <input
                value={newPwd}
                onChange={(e) => setNewPwd(e.target.value)}
                type="password"
                placeholder="密码"
                className="mb-3 h-10 w-full rounded-lg bg-black/5 px-3 text-[14px] text-ink-1 placeholder:text-ink-3"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setAdding(false)
                    setNewPhone('')
                    setNewPwd('')
                  }}
                  className="flex-1 rounded-full bg-black/5 py-2.5 text-[14px]"
                >
                  取消
                </button>
                <button
                  onClick={submitAdd}
                  className="flex-1 rounded-full bg-[#7C3AED] py-2.5 text-[14px] font-semibold text-white active:scale-95"
                >
                  确认添加
                </button>
              </div>
            </div>
          ) : !full ? (
            <button
              onClick={() => setAdding(true)}
              className="flex w-full items-center gap-3 py-3.5 text-left"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black/5">
                <Plus size={20} className="text-ink-2" />
              </span>
              <span className="text-[15px]">添加账号</span>
            </button>
          ) : (
            <p className="py-3.5 text-center text-[13px] text-ink-3">最多支持3个账号，已满</p>
          )}
        </div>
        <p className="px-4 pt-4 text-[12px] text-ink-3">支持至多3个账号间切换</p>
      </div>
    </div>
  )
}
