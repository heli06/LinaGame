import { useEffect, useState } from 'react'
import { ChevronLeft, Search, Navigation, MapPin, Building2, Store } from 'lucide-react'
import { useUiStore } from '../../stores/uiStore'
import { useStoryStore } from '../../stores/storyStore'
import { dispatch } from '../../story/engine'
import { classifyMapQuery, type MapQuery } from '../../story/answers'
import { F } from '../../story/flags'

interface Poi {
  name: string
  addr: string
  meta: string
  /** 小地图上的相对坐标（可选） */
  pos?: { x: number; y: number }
  color?: string
}

const POIS: Record<MapQuery, Poi[]> = {
  pizza: [
    {
      name: '达美茵披萨（滨盛路店）',
      addr: '滨盛路201号 · 彩虹城商业广场2层',
      meta: '所在小区：彩虹城 · 营业至凌晨1点',
      pos: { x: 40, y: 72 },
      color: '#E2574C',
    },
    {
      name: '达美茵披萨（江南大道店）',
      addr: '江南大道588号 · 钱江社区底商',
      meta: '所在小区：钱江社区 · 营业至午夜',
      pos: { x: 164, y: 66 },
      color: '#E2574C',
    },
    {
      name: '达美茵披萨（云栖路店）',
      addr: '云栖路12号 · 溪墅社区1层',
      meta: '所在小区：溪墅社区 · 24小时营业',
      pos: { x: 150, y: 130 },
      color: '#C2410C',
    },
    {
      name: '达美茵披萨（网商路店）',
      addr: '网商路88号 · 永安社区商业街1层',
      meta: '所在小区：永安社区 · 营业至凌晨2点',
      pos: { x: 100, y: 128 },
      color: '#E2574C',
    },
  ],
  community: [
    {
      name: '永安社区',
      addr: '网商路88号 · 共12栋',
      meta: '楼下即达美茵披萨（网商路店）',
      pos: { x: 100, y: 128 },
      color: '#10AEFF',
    },
  ],
  company: [
    {
      name: '音浪科技（滨江园区）',
      addr: '滨江区滨江大道100号',
      meta: '距永安社区 2.1km · 园区带围墙与密集绿化',
      pos: { x: 28, y: 128 },
      color: '#7C3AED',
    },
    {
      name: '音浪科技（云栖园区）',
      addr: '西湖区云栖路9号',
      meta: '距永安社区 2.0km · 一楼靠窗工位视野最佳',
      pos: { x: 172, y: 128 },
      color: '#7C3AED',
    },
    {
      name: '音浪科技（西溪园区）',
      addr: '西溪湿地北侧天目山路500号',
      meta: '距永安社区 15km · 客服与运营中心',
      pos: { x: 52, y: 42 },
      color: '#7C3AED',
    },
  ],
  none: [],
}

export default function MapApp() {
  const [kw, setKw] = useState('')
  const [query, setQuery] = useState<MapQuery>('none')
  const [sel, setSel] = useState(0)
  const ui = useUiStore
  const flags = useStoryStore((s) => s.flags)
  const knowsCommunity = flags.includes(F.knowsCommunity)

  // 切换搜索词时，默认选中第一个结果
  useEffect(() => {
    setSel(0)
  }, [query])

  const doSearch = () => {
    const q = classifyMapQuery(kw)
    setQuery(q)
    dispatch({ type: 'searchMap', payload: { keyword: kw, query: q } })
  }

  const results = POIS[query]

  return (
    <div className="flex h-full flex-col bg-[#F2F5F9]">
      <header className="flex h-14 shrink-0 items-center gap-2 bg-gradient-to-b from-[#10AEFF] to-[#0288D1] px-2 text-white">
        {query !== 'none' && (
          <button
            onClick={() => {
              setQuery('none')
              setKw('')
            }}
            className="p-1"
          >
            <ChevronLeft size={24} />
          </button>
        )}
        <div className="flex flex-1 items-center gap-1.5 rounded-full bg-white/95 px-3 py-2">
          <Search size={14} className="shrink-0 text-ink-3" />
          <input
            value={kw}
            onChange={(e) => setKw(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && doSearch()}
            placeholder="搜索地点，如：达美茵披萨"
            className="w-full bg-transparent text-[13px] text-ink-1 placeholder:text-ink-3"
          />
          {kw.trim() && (
            <button onClick={doSearch} className="shrink-0 text-[12px] font-medium text-[#0288D1]">
              搜索
            </button>
          )}
        </div>
      </header>

      {/* 地图画布 */}
      <div className="relative h-56 shrink-0 overflow-hidden border-b border-black/10">
        {query === 'none' ? (
          /* 默认地图：显示玩家定位 */
          <svg viewBox="0 0 200 160" className="h-full w-full">
            <rect width="200" height="160" fill="#E8F0E4" />
            {/* 河 */}
            <path d="M0 60 C 40 52 70 70 110 58 S 170 44 200 52" fill="none" stroke="#A8D4F0" strokeWidth="14" />
            {/* 主干道 */}
            <rect x="0" y="122" width="200" height="10" fill="#ffffff" />
            <rect x="0" y="126" width="200" height="2" fill="#ffd766" />
            <rect x="94" y="0" width="12" height="160" fill="#ffffff" opacity="0.9" />
            <rect x="46" y="30" width="120" height="8" fill="#ffffff" opacity="0.8" />
            <rect x="160" y="30" width="8" height="90" fill="#ffffff" opacity="0.7" />
            {/* 街区 */}
            <rect x="16" y="88" width="60" height="30" rx="4" fill="#DCE8D4" />
            <rect x="112" y="88" width="72" height="30" rx="4" fill="#DCE8D4" />
            <rect x="16" y="16" width="70" height="34" rx="4" fill="#D7E3EF" />
            {/* 标记 */}
            {results.map((p) => (
              <g key={p.name} transform={`translate(${p.pos!.x - 8} ${p.pos!.y - 8})`}>
                <path d="M8 0 C13 0 16 3 16 8 C16 13 8 20 8 20 C8 20 0 13 0 8 C0 3 3 0 8 0 Z" fill={p.color} stroke="#fff" strokeWidth="1.5" />
                <circle cx="8" cy="7.5" r="2.5" fill="#fff" />
              </g>
            ))}
            {knowsCommunity && (
              <g transform="translate(92 120)">
                <circle r="6" fill="#10AEFF" stroke="#fff" strokeWidth="2" />
                <text x="10" y="-2" fontSize="7" fill="#0B7FB0" fontFamily="inherit" fontWeight="bold">
                  永安社区
                </text>
              </g>
            )}
            {/* 定位点（玩家自身） */}
            <circle cx="100" cy="70" r="5" fill="#10AEFF" opacity="0.9" />
            <circle cx="100" cy="70" r="9" fill="#10AEFF" opacity="0.25" />
          </svg>
        ) : (
          /* 跳转后的区域地图：与默认地图同画风，但为另一处布局，不含玩家定位 */
          <svg key={`dest-${query}`} viewBox="0 0 200 160" className="h-full w-full animate-mapJump">
            <rect width="200" height="160" fill="#E8F0E4" />
            {/* 另一条河（走向不同，示意远郊） */}
            <path d="M-10 138 C 40 118 70 150 120 128 S 180 108 210 124" fill="none" stroke="#A8D4F0" strokeWidth="14" />
            {/* 高速 / 主干道（不同布局） */}
            <rect x="0" y="40" width="200" height="10" fill="#ffffff" />
            <rect x="0" y="44" width="200" height="2" fill="#ffd766" />
            <rect x="86" y="0" width="10" height="160" fill="#ffffff" opacity="0.9" />
            <rect x="30" y="92" width="130" height="8" fill="#ffffff" opacity="0.8" />
            {/* 街区（不同位置） */}
            <rect x="14" y="60" width="64" height="34" rx="4" fill="#DCE8D4" />
            <rect x="110" y="58" width="80" height="36" rx="4" fill="#DCE8D4" />
            <rect x="20" y="14" width="60" height="22" rx="4" fill="#D7E3EF" />
            {/* 目的地标记（无玩家定位点）：选中项高亮，其余淡化 */}
            {results.map((p, i) => (
              <g key={p.name} transform={`translate(${p.pos!.x - 8} ${p.pos!.y - 8})`} opacity={i === sel ? 1 : 0.35}>
                {i === sel && <circle cx="8" cy="8" r="13" fill={p.color} opacity="0.25" />}
                <path d="M8 0 C13 0 16 3 16 8 C16 13 8 20 8 20 C8 20 0 13 0 8 C0 3 3 0 8 0 Z" fill={p.color} stroke="#fff" strokeWidth={i === sel ? 2 : 1.5} />
                <circle cx="8" cy="7.5" r="2.5" fill="#fff" />
              </g>
            ))}
            {knowsCommunity && query === 'company' && (
              <text x="100" y="150" textAnchor="middle" fontSize="6.5" fill="#7a8694" fontFamily="inherit">
                滨江园区 —— 永安社区 —— 云栖园区：等距分布
              </text>
            )}
          </svg>
        )}
        <div className="absolute bottom-2 right-3 flex items-center gap-1 text-[10px] text-ink-2">
          <Navigation size={10} /> 雀得地图
        </div>
      </div>

      {/* 搜索结果 / 热门 */}
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {query === 'none' ? (
          <div className="p-4">
            <p className="mb-2 text-[13px] font-medium text-ink-2">大家都在搜</p>
            <div className="flex flex-wrap gap-2">
              {['达美茵披萨', '音浪科技'].map((h) => (
                <button
                  key={h}
                  onClick={() => {
                    setKw(h)
                    setQuery(classifyMapQuery(h))
                    dispatch({ type: 'searchMap', payload: { keyword: h, query: classifyMapQuery(h) } })
                  }}
                  className="rounded-full bg-white px-3 py-1.5 text-[12px] text-ink-1 shadow-sm active:scale-95"
                >
                  {h}
                </button>
              ))}
            </div>
            <p className="mt-8 px-4 text-center text-[12px] leading-5 text-ink-3">
              输入关键词，看看这座城市里藏着什么线索。
            </p>
          </div>
        ) : (
          <div className="p-3">
            {results.map((p, i) => (
              <div
                key={p.name}
                onClick={() => setSel(i)}
                className={`mb-2.5 cursor-pointer rounded-xl bg-white p-3.5 shadow-sm transition ${
                  i === sel ? 'ring-2 ring-[#10AEFF]' : 'hover:bg-[#F7FAFD]'
                }`}
              >
                <p className="flex items-center gap-1.5 text-[15px] font-semibold text-ink-1">
                  {query === 'company' ? (
                    <Building2 size={15} className="text-[#7C3AED]" />
                  ) : (
                    <Store size={15} className="text-[#E2574C]" />
                  )}
                  {p.name}
                </p>
                <p className="mt-1 flex items-center gap-1 text-[13px] leading-5 text-ink-2">
                  <MapPin size={12} className="shrink-0 text-ink-3" />
                  {p.addr}
                </p>
                <p className="mt-1.5 rounded-md bg-[#F0F7FF] px-2 py-1.5 text-[12px] leading-4 text-[#0B7FB0]">
                  {p.meta}
                </p>
              </div>
            ))}
            <p className="px-4 py-2 text-[11px] text-ink-3">
              {results.length} 个相关结果
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
