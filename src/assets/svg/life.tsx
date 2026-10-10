/** 生活场景 SVG 素材：梦核走廊、搬家纸箱、披萨店 */

interface SvgProps {
  width?: number
  height?: number
}

/** 梦核走廊：门牌上藏着莉娜的房号 1304 */
export function CorridorDreamcore({ width = 200, height = 150 }: SvgProps) {
  return (
    <svg viewBox="0 0 200 150" width={width} height={height} style={{ display: 'block' }}>
      <defs>
        <linearGradient id="cd-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8ed8d8" />
          <stop offset="1" stopColor="#b7ecec" />
        </linearGradient>
        <linearGradient id="cd-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#78bdb5" />
          <stop offset="1" stopColor="#5da39a" />
        </linearGradient>
      </defs>
      <rect width="200" height="150" fill="url(#cd-bg)" />
      {/* 天花板与顶灯 */}
      <polygon points="0,0 200,0 140,30 60,30" fill="#d8f3f3" />
      <polygon points="72,6 128,6 118,20 82,20" fill="#ffffff" opacity="0.9" />
      <polygon points="30,2 58,2 54,12 26,12" fill="#ffffff" opacity="0.55" />
      <polygon points="142,2 170,2 174,12 146,12" fill="#ffffff" opacity="0.55" />
      {/* 墙壁 */}
      <polygon points="0,0 60,30 60,120 0,150" fill="#a9dede" />
      <polygon points="200,0 140,30 140,120 200,150" fill="#a9dede" />
      {/* 两侧门（透视） */}
      <polygon points="6,40 42,46 42,88 6,96" fill="#2e7f86" />
      <circle cx="36" cy="70" r="2" fill="#d8f3f3" />
      <polygon points="194,40 158,46 158,88 194,96" fill="#2e7f86" />
      <circle cx="164" cy="70" r="2" fill="#d8f3f3" />
      <polygon points="10,100 46,104 46,128 10,132" fill="#33898f" opacity="0.85" />
      <polygon points="190,100 154,104 154,128 190,132" fill="#33898f" opacity="0.85" />
      {/* 尽头墙与大门 */}
      <rect x="60" y="30" width="80" height="90" fill="#93d1d4" />
      <rect x="83" y="52" width="34" height="68" rx="2" fill="#22525a" />
      <rect x="83" y="52" width="34" height="68" rx="2" fill="none" stroke="#9adad6" strokeWidth="2" />
      {/* 门半开，屋内漆黑 */}
      <polygon points="86,54 110,58 110,118 86,120" fill="#0d2b30" />
      {/* 门牌：13层 1304 */}
      <rect x="87" y="38" width="26" height="11" rx="2" fill="#ffffff" stroke="#5aa8a4" />
      <text
        x="100"
        y="46.5"
        textAnchor="middle"
        fontSize="7.5"
        fontWeight="bold"
        fill="#124b4f"
        fontFamily="inherit"
      >
        1304
      </text>
      <text x="100" y="33" textAnchor="middle" fontSize="6" fill="#2e7f86" fontFamily="inherit">
        13层
      </text>
      {/* 地面 */}
      <polygon points="0,150 200,150 140,120 60,120" fill="url(#cd-floor)" />
      <polygon points="60,120 140,120 136,126 64,126" fill="#8fcfc7" />
      <polygon points="64,126 136,126 130,134 70,134" fill="#7fc2b9" />
      <polygon points="70,134 130,134 122,144 78,144" fill="#6fb3aa" />
      {/* 墙上挂画 */}
      <rect x="70" y="44" width="12" height="9" fill="#ffffff" opacity="0.8" />
      <rect x="118" y="44" width="12" height="9" fill="#ffffff" opacity="0.8" />
      {/* 泛光 */}
      <rect width="200" height="150" fill="#ffffff" opacity="0.08" />
    </svg>
  )
}

/** 搬家纸箱 */
export function BoxesPhoto({ width = 200, height = 150 }: SvgProps) {
  return (
    <svg viewBox="0 0 200 150" width={width} height={height} style={{ display: 'block' }}>
      <defs>
        <radialGradient id="bx-light" cx="0.3" cy="0.2" r="0.9">
          <stop offset="0" stopColor="#f7ead2" />
          <stop offset="1" stopColor="#d9c3a3" />
        </radialGradient>
      </defs>
      <rect width="200" height="150" fill="url(#bx-light)" />
      <rect y="104" width="200" height="46" fill="#b89f85" />
      <rect y="104" width="200" height="3" fill="#a08a71" />
      {/* 三摞纸箱 */}
      <g>
        <rect x="18" y="66" width="46" height="40" rx="2" fill="#c9a76b" stroke="#a5814a" />
        <rect x="18" y="66" width="46" height="7" fill="#dcbf8e" />
        <rect x="38" y="66" width="6" height="40" fill="#e8d5b0" opacity="0.7" />
        <text x="41" y="92" textAnchor="middle" fontSize="10" fill="#7a5c33" fontFamily="inherit">
          书
        </text>
      </g>
      <g>
        <rect x="30" y="26" width="40" height="36" rx="2" fill="#bfa067" stroke="#9a7a45" />
        <rect x="30" y="26" width="40" height="6" fill="#d6b988" />
        <text x="50" y="50" textAnchor="middle" fontSize="9" fill="#6d5230" fontFamily="inherit">
          桌游
        </text>
      </g>
      <g>
        <rect x="92" y="82" width="52" height="24" rx="2" fill="#c9a76b" stroke="#a5814a" />
        <rect x="92" y="82" width="52" height="5" fill="#dcbf8e" />
        <text x="118" y="99" textAnchor="middle" fontSize="9" fill="#7a5c33" fontFamily="inherit">
          桌游·下
        </text>
      </g>
      <g>
        <rect x="104" y="56" width="40" height="26" rx="2" fill="#bfa067" stroke="#9a7a45" />
        <text x="124" y="73" textAnchor="middle" fontSize="9" fill="#6d5230" fontFamily="inherit">
          骰子
        </text>
      </g>
      {/* 卷尺与记号笔 */}
      <rect x="158" y="96" width="26" height="8" rx="2" fill="#e2574c" transform="rotate(-8 158 96)" />
      <rect x="160" y="118" width="22" height="4" rx="2" fill="#3a55c8" />
      {/* 落地灯暖光 */}
      <circle cx="30" cy="24" r="34" fill="#ffdf9e" opacity="0.35" />
      <text x="196" y="142" textAnchor="end" fontSize="7" fill="#8c7455" fontFamily="inherit">
        搬家·第一阶段
      </text>
    </svg>
  )
}

/** 达美茵披萨（网商路店）门头 */
export function PizzaShop({ width = 200, height = 150 }: SvgProps) {
  return (
    <svg viewBox="0 0 200 150" width={width} height={height} style={{ display: 'block' }}>
      <defs>
        <linearGradient id="pz-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#17273f" />
          <stop offset="1" stopColor="#2b3f5e" />
        </linearGradient>
        <radialGradient id="pz-glow" cx="0.5" cy="0.7" r="0.8">
          <stop offset="0" stopColor="#ffd98a" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="200" height="150" fill="url(#pz-sky)" />
      <circle cx="170" cy="24" r="9" fill="#ffedbd" opacity="0.8" />
      {/* 店铺主体 */}
      <rect x="24" y="46" width="152" height="88" fill="#3a3327" />
      <rect x="24" y="38" width="152" height="14" fill="#26211a" />
      {/* 招牌 */}
      <rect x="34" y="24" width="132" height="26" rx="4" fill="#d6452e" />
      <text x="100" y="43" textAnchor="middle" fontSize="15" fontWeight="bold" fill="#ffe9c9" fontFamily="inherit">
        达美茵披萨
      </text>
      <text x="100" y="60" textAnchor="middle" fontSize="8" fill="#e8d5a8" fontFamily="inherit">
        网商路店 · 营业中
      </text>
      {/* 雨棚 */}
      <g>
        <rect x="24" y="68" width="152" height="10" fill="#e8e0d0" />
        <rect x="24" y="68" width="19" height="10" fill="#d6452e" />
        <rect x="62" y="68" width="19" height="10" fill="#d6452e" />
        <rect x="100" y="68" width="19" height="10" fill="#d6452e" />
        <rect x="138" y="68" width="19" height="10" fill="#d6452e" />
      </g>
      {/* 玻璃窗与暖光 */}
      <rect x="36" y="82" width="128" height="52" fill="#ffdf9e" opacity="0.25" />
      <rect x="36" y="82" width="128" height="52" fill="#1c1a15" />
      <circle cx="100" cy="108" r="200" fill="url(#pz-glow)" />
      {/* 窗内披萨 */}
      <circle cx="86" cy="110" r="14" fill="#f3c04a" />
      <circle cx="86" cy="110" r="14" fill="none" stroke="#d89a2b" strokeWidth="3" />
      <circle cx="81" cy="106" r="2.5" fill="#e2574c" />
      <circle cx="91" cy="112" r="2.5" fill="#e2574c" />
      <circle cx="82" cy="114" r="2.2" fill="#e2574c" />
      {/* 柜台 */}
      <rect x="118" y="96" width="46" height="38" fill="#5a4a33" />
      <rect x="118" y="96" width="46" height="6" fill="#8a7455" />
      {/* 地面 */}
      <rect y="134" width="200" height="16" fill="#20222a" />
      <text x="8" y="145" fontSize="7" fill="#c8d4e8" opacity="0.7" fontFamily="inherit">
        网商路 88 号 · 凌晨
      </text>
    </svg>
  )
}
