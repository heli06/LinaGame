import { useEffect, useState } from 'react'
import { ChevronLeft, Search, Navigation, MapPin, Building2, Store } from 'lucide-react'
import { useUiStore } from '../../stores/uiStore'
import { useStoryStore } from '../../stores/storyStore'
import { dispatch } from '../../story/engine'
import { classifyMapQuery, type MapQuery } from '../../story/answers'
import { F } from '../../story/flags'

interface Poi {
  id: string
  name: string
  addr: string
  meta: string
  /** 小地图上的相对坐标（可选） */
  pos?: { x: number; y: number }
  color?: string
}

/** 各 POI 在共用城市图上的固定坐标（与搜索词无关，保证两次搜索可对照位置） */
const MARK: Record<string, { x: number; y: number }> = {
  home: { x: 100, y: 82 },
  pizza_bs: { x: 40, y: 72 },
  pizza_jn: { x: 164, y: 66 },
  pizza_yx: { x: 150, y: 130 },
  binjiang: { x: 100, y: 32 },
  yunqi: { x: 100, y: 132 },
  xixi: { x: 24, y: 110 },
}

/** 缩放到较小的城市总览底图：不规则路网 + 草地/建筑区，含河流/泛化地名（不直接标注解谜位置） */
function CityBase() {
  const roads = [
    'M-5 30 C 30 24 60 36 95 30 S 160 22 205 32',
    'M-5 64 C 40 70 80 58 120 66 S 175 72 205 62',
    'M-5 100 C 35 94 75 108 115 100 S 170 92 205 102',
    'M-5 134 C 30 140 70 130 110 136 S 165 142 205 132',
    'M30 -5 C 24 40 36 80 28 120 S 22 150 32 165',
    'M72 -5 C 80 40 66 80 74 120 S 80 150 70 165',
    'M118 -5 C 110 40 124 80 116 120 S 110 150 120 165',
    'M162 -5 C 168 40 154 80 164 120 S 168 150 158 165',
  ]
  const grass: [number, number, number, number][] = [
    [8, 6, 38, 20],
    [150, 6, 46, 20],
    [86, 6, 28, 14],
  ]
  const buildings: [number, number][] = [
    [12, 42], [20, 42], [12, 50], [20, 50], [28, 44],
    [174, 34], [182, 34], [174, 42], [182, 42],
    [130, 108], [138, 108], [130, 116], [138, 116], [146, 108], [146, 116],
    [44, 114], [52, 114], [44, 122], [52, 122],
    [96, 116], [104, 116], [96, 124],
  ]
  const dots: [number, number][] = [
    [30, 84], [60, 54], [150, 78], [170, 100], [80, 96],
    [120, 44], [20, 70], [188, 70], [56, 128], [160, 50],
    [110, 22], [36, 22], [180, 122], [8, 122], [90, 60],
  ]
  return (
    <>
      <rect width="200" height="160" fill="#E8EAE0" />
      {/* 河流（沿底部走，避开所有坐标点） */}
      <path
        d="M-5 152 C 45 144 95 154 145 146 C 175 142 195 145 205 150"
        fill="none"
        stroke="#BFE0F0"
        strokeWidth="13"
      />
      {/* 草地 */}
      {grass.map(([x, y, w, h], i) => (
        <rect key={`g${i}`} x={x} y={y} width={w} height={h} rx="6" fill="#C9E6C2" stroke="#A9D2A0" strokeWidth="1" />
      ))}
      {/* 建筑区：成片小楼群 */}
      {buildings.map(([x, y], i) => (
        <rect key={`bd${i}`} x={x} y={y} width="7" height="7" rx="1" fill="#C7CCD3" stroke="#B3B9C1" strokeWidth="0.5" />
      ))}
      {/* 不规则路网（白底 + 黄色中线） */}
      {roads.map((d, i) => (
        <g key={`r${i}`}>
          <path d={d} fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
          <path d={d} fill="none" stroke="#FFD54A" strokeWidth="0.8" opacity="0.7" />
        </g>
      ))}
      {/* 其他店铺点，增加密度 */}
      {dots.map(([dx, dy], k) => (
        <circle key={`d${k}`} cx={dx} cy={dy} r="1.5" fill="#AEB4BA" />
      ))}
    </>
  )
}

const POIS: Record<MapQuery, Poi[]> = {
  pizza: [
    {
      id: 'pizza_bs',
      name: '达美茵披萨（滨盛路店）',
      addr: '滨盛路201号 · 彩虹城商业广场2层',
      meta: '所在小区：彩虹城 · 营业至凌晨1点',
      pos: { x: 40, y: 72 },
      color: '#E2574C',
    },
    {
      id: 'pizza_jn',
      name: '达美茵披萨（江南大道店）',
      addr: '江南大道588号 · 钱江社区底商',
      meta: '所在小区：钱江社区 · 营业至午夜',
      pos: { x: 164, y: 66 },
      color: '#E2574C',
    },
    {
      id: 'home',
      name: '达美茵披萨（网商路店）',
      addr: '网商路88号 · 永安社区商业街1层',
      meta: '所在小区：永安社区 · 营业至凌晨2点',
      pos: { x: 100, y: 128 },
      color: '#E2574C',
    },
    {
      id: 'pizza_yx',
      name: '达美茵披萨（云栖路店）',
      addr: '云栖路12号 · 溪墅社区1层',
      meta: '所在小区：溪墅社区 · 24小时营业',
      pos: { x: 150, y: 130 },
      color: '#C2410C',
    },
  ],
  community: [
    {
      id: 'home',
      name: '永安社区',
      addr: '网商路88号 · 共12栋',
      meta: '楼下即达美茵披萨（网商路店）',
      pos: { x: 100, y: 128 },
      color: '#10AEFF',
    },
  ],
  company: [
    {
      id: 'binjiang',
      name: '音浪科技（北山园区）',
      addr: '拱墅区北山街66号',
      meta: '科技园区 · 距您 83.6km',
      pos: { x: 28, y: 128 },
      color: '#7C3AED',
    },
    {
      id: 'yunqi',
      name: '音浪科技（云栖园区）',
      addr: '西湖区云栖路9号',
      meta: '研发中心 · 距您 101.2km',
      pos: { x: 172, y: 128 },
      color: '#7C3AED',
    },
    {
      id: 'xixi',
      name: '音浪科技（城西园区）',
      addr: '西湖区文新路120号',
      meta: '企业园区 · 距您 122km',
      pos: { x: 52, y: 42 },
      color: '#7C3AED',
    },
  ],
  none: [],
}

export default function MapApp() {
  const [kw, setKw] = useState('')
  const [query, setQuery] = useState<MapQuery>('none')
  const [sel, setSel] = useState('')
  const ui = useUiStore
  const flags = useStoryStore((s) => s.flags)
  const knowsCommunity = flags.includes(F.knowsCommunity)

  // 切换搜索词时，默认选中第一个结果（按 id 高亮地图）
  useEffect(() => {
    setSel(POIS[query]?.[0]?.id ?? '')
  }, [query])

  const doSearch = () => {
    const q = classifyMapQuery(kw)
    setQuery(q)
    dispatch({ type: 'searchMap', payload: { keyword: kw, query: q } })
  }

  const results = POIS[query]

  return (
    <div className="flex h-full flex-col bg-[#F2F5F9]">
      <header className="flex h-14 shrink-0 items-center gap-2 bg-[#10AEFF] bg-gradient-to-b from-[#10AEFF] to-[#0288D1] px-2 text-white">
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
      <div className="relative h-80 shrink-0 overflow-hidden border-b border-black/10">
        {query === 'none' ? (
          /* 默认地图：显示玩家定位（保持原有简版样式） */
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
            {/* 定位点（玩家自身，不含任何解谜 POI） */}
            <circle cx="100" cy="70" r="5" fill="#10AEFF" opacity="0.9" />
            <circle cx="100" cy="70" r="9" fill="#10AEFF" opacity="0.25" />
          </svg>
        ) : (
          /* 跳转后的区域地图：同一张城市底图，但只显示当前搜索词对应的坐标点，且无玩家定位 */
          <svg key={`dest-${query}`} viewBox="0 0 200 160" className="h-full w-full animate-mapJump">
            <CityBase />
            {/* 仅渲染当前搜索词对应的点；选中项高亮，其余淡化 */}
            {results.map((p) => {
              const m = MARK[p.id]
              if (!m) return null
              const active = p.id === sel
              const s = active ? 1 : 0.82
              return (
                <g key={p.id} transform={`translate(${m.x} ${m.y}) scale(${s})`} opacity={active ? 1 : 0.5}>
                  {active && <circle cx="0" cy="-12" r="11" fill={p.color} opacity="0.22" />}
                  <path d="M0 0 C -4 -6 -5.5 -10 -5.5 -13 A5.5 5.5 0 1 1 5.5 -13 C5.5 -10 4 -6 0 0 Z" fill={p.color} stroke="#fff" strokeWidth="1.6" />
                  <circle cx="0" cy="-13" r="2.2" fill="#fff" />
                </g>
              )
            })}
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
            <p className="px-4 py-2 text-[11px] text-ink-3">
              {results.length} 个相关结果
            </p>
            {results.map((p) => (
              <div
                key={p.id}
                onClick={() => setSel(p.id)}
                className={`mb-2.5 cursor-pointer rounded-xl bg-white p-3.5 shadow-sm transition ${
                  p.id === sel ? 'ring-2 ring-[#10AEFF]' : 'hover:bg-[#F7FAFD]'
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
          </div>
        )}
      </div>
    </div>
  )
}
