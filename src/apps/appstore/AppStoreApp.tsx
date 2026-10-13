import { useEffect, useState } from 'react'
import { Search, Star, Download, Check, AudioWaveform } from 'lucide-react'
import { usePhoneStore } from '../../stores/phoneStore'
import { dispatch } from '../../story/engine'

const DECOR_APPS = [
  { name: '跳跳兔小游戏', size: '86MB', rating: 4.2, emoji: '🎮', desc: '一键跳一跳，吉星高照摇一摇' },
  { name: '拼图大作战', size: '156MB', rating: 3.9, emoji: '🧩', desc: '千张名画拼到天亮' },
  { name: '记账小本本', size: '24MB', rating: 4.7, emoji: '📒', desc: '开源节流，细水长流' },
  { name: '天气预报Plus', size: '65MB', rating: 4.0, emoji: '⛅', desc: '比对象更贴心的降水预报' },
]

/** 应用商店：下载安装音浪APP */
export default function AppStoreApp() {
  const installed = usePhoneStore((s) => s.installed)
  const showToast = usePhoneStore((s) => s.showToast)
  const install = usePhoneStore((s) => s.install)
  const openApp = usePhoneStore((s) => s.openApp)
  const hasYinlang = installed.includes('yinlang')
  const [progress, setProgress] = useState(0)

  const download = () => {
    if (hasYinlang || (progress > 0 && progress < 100)) return
    setProgress(1)
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(timer)
          return 100
        }
        return p + 4 + Math.random() * 5
      })
    }, 120)
  }

  const state = hasYinlang ? 'installed' : progress >= 100 ? 'installed' : progress > 0 ? 'downloading' : 'none'

  // 下载完成：安装到桌面（副作用移入 effect，避免渲染期更新）
  useEffect(() => {
    if (progress >= 100 && !hasYinlang) {
      install('yinlang')
      dispatch({ type: 'downloadYinlang', payload: {} })
      showToast('音浪已安装到桌面')
    }
  }, [progress >= 100, hasYinlang])

  return (
    <div className="flex h-full flex-col bg-[#F2F2F7]">
      <header className="flex h-14 shrink-0 items-center gap-2 bg-white px-4">
        <p className="text-[18px] font-bold text-ink-1">应用商店</p>
        <div className="ml-auto flex items-center gap-1.5 rounded-full bg-[#F2F2F7] px-3 py-1.5">
          <Search size={13} className="text-ink-3" />
          <input placeholder="搜索应用" className="w-28 bg-transparent text-[12px] text-ink-1 placeholder:text-ink-3" />
        </div>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar p-3">
        {/* 音浪 大卡 */}
        <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-[#1A1030] via-[#241543] to-[#3A1D5C] p-4 text-white shadow-lg">
          <div className="flex items-center gap-3">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#C026D3] shadow-lg">
              <AudioWaveform size={30} className="text-white" />
            </span>
            <div className="flex-1">
              <p className="text-[17px] font-bold">音浪</p>
              <p className="mt-0.5 text-[11px] text-white/60">听歌 · 会员 · 激励积分</p>
              <p className="mt-1 flex items-center gap-1 text-[11px] text-white/80">
                <Star size={10} className="fill-gold text-gold" /> 4.8 · 下载 2.3亿 · 48MB
              </p>
            </div>
            <button
              onClick={download}
              disabled={state === 'downloading'}
              className={`flex h-9 items-center gap-1 rounded-full px-4 text-[13px] font-semibold transition active:scale-95 ${
                state === 'installed'
                  ? 'bg-white/15 text-white'
                  : state === 'downloading'
                    ? 'bg-white/10 text-white/60'
                    : 'bg-white text-[#7C3AED]'
              }`}
            >
              {state === 'installed' ? (
                <span onClick={() => openApp('yinlang')} className="flex items-center gap-1">
                  <Check size={14} /> 打开
                </span>
              ) : state === 'downloading' ? (
                `${Math.min(99, Math.floor(progress))}%`
              ) : (
                <>
                  <Download size={14} /> 下载
                </>
              )}
            </button>
          </div>
          {state === 'downloading' && (
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#C026D3] to-[#FFC300] transition-all"
                style={{ width: `${Math.min(100, progress)}%` }}
              />
            </div>
          )}
          <p className="mt-3 text-[11px] leading-4 text-white/50">
            编辑推荐：#为了热爱的每一个音符# 听歌免费，看激励视频还能领积分换会员。
          </p>
        </div>

        <p className="mb-2 mt-5 px-1 text-[14px] font-semibold text-ink-1">本周热门</p>
        <div className="rounded-xl bg-white">
          {DECOR_APPS.map((a, i) => (
            <div key={a.name} className={`flex items-center gap-3 px-4 py-3 ${i ? 'border-t border-black/5' : ''}`}>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F2F2F7] text-3xl">{a.emoji}</span>
              <div className="flex-1">
                <p className="text-[14px] font-medium text-ink-1">{a.name}</p>
                <p className="text-[11px] text-ink-3">
                  {a.desc} · {a.size}
                </p>
              </div>
              <button
                onClick={() => showToast('该应用暂不支持安装')}
                className="rounded-full bg-[#F0F7FF] px-3 py-1.5 text-[12px] font-medium text-[#0B7FB0] active:scale-95"
              >
                安装
              </button>
            </div>
          ))}
        </div>
        <p className="py-6 text-center text-[11px] text-ink-3">商店内应用纯属虚构 · 请勿当真</p>
      </div>
    </div>
  )
}
