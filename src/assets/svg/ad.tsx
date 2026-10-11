/** 激励视频里的"摇一摇"广告素材 */

interface SvgProps {
  width?: number
  height?: number
}

export function ShakeAd({ width = 320, height = 140 }: SvgProps) {
  return (
    <svg viewBox="0 0 320 140" width={width} height={height} style={{ display: 'block' }}>
      <defs>
        <linearGradient id="ad-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff5f6d" />
          <stop offset="0.5" stopColor="#ff9966" />
          <stop offset="1" stopColor="#f7b733" />
        </linearGradient>
      </defs>
      <rect width="320" height="140" fill="url(#ad-bg)" />
      <circle cx="40" cy="30" r="60" fill="#ffffff" opacity="0.15" />
      <circle cx="280" cy="120" r="50" fill="#ffffff" opacity="0.12" />
      {/* 手机摇动图形 */}
      <g transform="translate(38 44)">
        <rect x="14" y="6" width="34" height="58" rx="6" fill="#fff" stroke="#e2e2e2" />
        <rect x="18" y="12" width="26" height="44" rx="3" fill="#ffe1c9" />
        <path d="M-8 20 q-8 15 0 30 M64 20 q8 15 0 30" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>
      {/* 广告文案 */}
      <text x="100" y="58" fontSize="26" fontWeight="bold" fill="#fff" fontFamily="inherit">
        摇一摇
      </text>
      <text x="100" y="86" fontSize="15" fill="#fff" opacity="0.95" fontFamily="inherit">
        最高领 <tspan fontWeight="bold" fontSize="19">88.88</tspan> 元现金红包
      </text>
      <text x="100" y="106" fontSize="10" fill="#fff" opacity="0.7" fontFamily="inherit">
        已有 9999+ 人摇中 · 今日剩余 3 次
      </text>
      <rect x="216" y="98" width="82" height="26" rx="13" fill="#fff" />
      <text x="257" y="115" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#ff5f6d" fontFamily="inherit">
        立即摇动
      </text>
      {/* 故意做得超小的关闭按钮（剧情梗） */}
      <g>
        <circle cx="316" cy="8" r="5" fill="#00000055" />
        <path d="M313.5 5.5 L318.5 10.5 M318.5 5.5 L313.5 10.5" stroke="#fff" strokeWidth="1.2" />
      </g>
    </svg>
  )
}

/** 开屏广告素材：淘了个宝 双11 商品促销 */
export function TaobaoAd({ width = 320, height = 140 }: SvgProps) {
  return (
    <svg viewBox="0 0 320 140" width={width} height={height} style={{ display: 'block' }}>
      <defs>
        <linearGradient id="tb-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF7A00" />
          <stop offset="1" stopColor="#FF3B00" />
        </linearGradient>
      </defs>
      <rect width="320" height="140" fill="url(#tb-bg)" />
      <circle cx="40" cy="28" r="55" fill="#ffffff" opacity="0.12" />
      <circle cx="292" cy="122" r="46" fill="#ffffff" opacity="0.10" />
      {/* 商品图：礼盒/好货示意 */}
      <g transform="translate(26 38)">
        <rect x="6" y="6" width="58" height="58" rx="8" fill="#fff" opacity="0.96" />
        <rect x="20" y="18" width="30" height="22" rx="3" fill="#FF5000" />
        <circle cx="35" cy="52" r="6" fill="#FFC400" />
        <path d="M35 40 v10 M30 45 h10" stroke="#fff" strokeWidth="3" />
      </g>
      {/* 文案 */}
      <text x="100" y="54" fontSize="24" fontWeight="bold" fill="#fff" fontFamily="inherit">
        双11提前购
      </text>
      <text x="100" y="82" fontSize="15" fill="#fff" opacity="0.95" fontFamily="inherit">
        全场 <tspan fontWeight="bold" fill="#FFE600" fontSize="19">5折</tspan> 起 · 限时秒杀
      </text>
      <text x="100" y="104" fontSize="10" fill="#fff" opacity="0.82" fontFamily="inherit">
        淘了个宝 · 亿万好货等你来
      </text>
      <rect x="214" y="98" width="84" height="28" rx="14" fill="#fff" />
      <text x="256" y="116" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#FF3B00" fontFamily="inherit">
        立即抢购
      </text>
      {/* 故意做得超小的关闭按钮（剧情梗） */}
      <g>
        <circle cx="316" cy="8" r="5" fill="#00000055" />
        <path d="M313.5 5.5 L318.5 10.5 M318.5 5.5 L313.5 10.5" stroke="#fff" strokeWidth="1.2" />
      </g>
    </svg>
  )
}
