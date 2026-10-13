/** 激励视频里的虚构香水品牌广告素材 */

interface SvgProps {
  width?: number
  height?: number
}

export function PerfumeAd({ width = 320, height = 140 }: SvgProps) {
  return (
    <svg viewBox="0 0 320 140" width={width} height={height} style={{ display: 'block' }}>
      <defs>
        <linearGradient id="perf-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2b1055" />
          <stop offset="0.5" stopColor="#7597de" />
          <stop offset="1" stopColor="#e0aaff" />
        </linearGradient>
        <linearGradient id="perf-bottle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd9ec" />
          <stop offset="1" stopColor="#c77dff" />
        </linearGradient>
      </defs>
      <rect width="320" height="140" fill="url(#perf-bg)" />
      <circle cx="44" cy="26" r="58" fill="#ffffff" opacity="0.12" />
      <circle cx="288" cy="124" r="46" fill="#ffffff" opacity="0.10" />
      {/* 香水瓶 */}
      <g transform="translate(30 30)">
        <rect x="20" y="0" width="14" height="14" rx="2" fill="#e0aaff" />
        <rect x="14" y="14" width="26" height="10" rx="2" fill="#9d4edd" />
        <rect x="10" y="24" width="34" height="56" rx="10" fill="url(#perf-bottle)" />
        <rect x="16" y="32" width="22" height="18" rx="3" fill="#ffffff" opacity="0.75" />
        <text x="27" y="45" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#7b2cbf" fontFamily="inherit">VEXIA</text>
        <circle cx="27" cy="68" r="6" fill="#ffd6f5" opacity="0.8" />
      </g>
      {/* 广告文案 */}
      <text x="104" y="52" fontSize="24" fontWeight="bold" fill="#fff" fontFamily="inherit">
        梵息 VEXIA
      </text>
      <text x="104" y="78" fontSize="13" fill="#fff" opacity="0.95" fontFamily="inherit">
        新香上市 · <tspan fontWeight="bold">限定礼盒</tspan>
      </text>
      <text x="104" y="98" fontSize="10" fill="#fff" opacity="0.8" fontFamily="inherit">
        前调雪松 · 中调白麝香 · 尾调广藿香
      </text>
      <rect x="226" y="100" width="84" height="26" rx="13" fill="#fff" />
      <text x="268" y="117" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#7b2cbf" fontFamily="inherit">
        立即了解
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
