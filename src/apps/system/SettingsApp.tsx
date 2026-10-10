import { useState } from 'react'
import { ChevronLeft, RotateCcw, Volume2, Moon, Wifi, Battery } from 'lucide-react'
import { usePhoneStore } from '../../stores/phoneStore'
import { hardRestart } from '../../stores/storyStore'

export default function SettingsApp() {
  const goHome = usePhoneStore((s) => s.goHome)
  const [confirm, setConfirm] = useState(false)

  return (
    <div className="flex h-full flex-col bg-[#f2f2f7]">
      <header className="flex h-14 shrink-0 items-center gap-2 border-b border-black/5 bg-white px-3">
        <button onClick={goHome} className="p-1 text-wechat-green">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-[17px] font-semibold text-ink-1">设置</h1>
      </header>
      <div className="flex-1 overflow-y-auto no-scrollbar p-4">
        <div className="mb-2 px-1 text-[13px] text-ink-2">通用</div>
        <div className="overflow-hidden rounded-xl bg-white">
          {[
            { icon: Volume2, label: '声音与震动', val: '' },
            { icon: Moon, label: '夜间模式', val: '未开启' },
            { icon: Wifi, label: '无线局域网', val: 'Home_5G' },
            { icon: Battery, label: '电池', val: '86%' },
          ].map((row, i) => (
            <div key={row.label} className={`flex items-center justify-between px-4 py-3 ${i ? 'border-t border-black/5' : ''}`}>
              <span className="flex items-center gap-3 text-[15px] text-ink-1">
                <row.icon size={18} className="text-ink-2" />
                {row.label}
              </span>
              <span className="text-[13px] text-ink-3">{row.val}</span>
            </div>
          ))}
        </div>

        <div className="mb-2 mt-6 px-1 text-[13px] text-ink-2">游戏</div>
        <div className="overflow-hidden rounded-xl bg-white">
          <div className="px-4 py-3">
            <p className="text-[13px] leading-5 text-ink-2">
              存档会自动保存在本机浏览器中。重新开始将清空全部剧情进度。
            </p>
          </div>
          <div className="border-t border-black/5 px-4 py-3">
            {confirm ? (
              <div className="flex items-center gap-3">
                <button
                  onClick={hardRestart}
                  className="flex items-center gap-1.5 rounded-lg bg-danger px-4 py-2 text-[14px] font-medium text-white active:scale-95"
                >
                  <RotateCcw size={15} /> 确认清空并重开
                </button>
                <button onClick={() => setConfirm(false)} className="text-[14px] text-ink-2">
                  取消
                </button>
              </div>
            ) : (
              <button onClick={() => setConfirm(true)} className="flex items-center gap-1.5 text-[15px] text-danger active:opacity-70">
                <RotateCcw size={16} /> 重新开始游戏
              </button>
            )}
          </div>
        </div>
        <p className="mt-8 text-center text-[11px] text-ink-3">莉娜去哪儿了 v1.0 · 本故事纯属虚构</p>
      </div>
    </div>
  )
}
