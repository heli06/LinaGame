/** 公司相关 SVG 素材：大门合照、工牌两半、工位照片 */

interface SvgProps {
  width?: number
  height?: number
}

/** 公司大门合照（入职两周年）：暴露公司名"音浪" */
export function CompanyGate({ width = 200, height = 150 }: SvgProps) {
  return (
    <svg viewBox="0 0 200 150" width={width} height={height} style={{ display: 'block' }}>
      <defs>
        <linearGradient id="gt-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9ed4f2" />
          <stop offset="1" stopColor="#d8eef9" />
        </linearGradient>
      </defs>
      <rect width="200" height="150" fill="url(#gt-sky)" />
      <circle cx="36" cy="28" r="12" fill="#ffe9a8" />
      {/* 大楼 */}
      <rect x="30" y="26" width="140" height="110" fill="#3f5378" />
      <rect x="44" y="40" width="112" height="86" fill="#7b9cc9" opacity="0.4" />
      <g opacity="0.5">
        {Array.from({ length: 4 }).map((_, r) =>
          Array.from({ length: 6 }).map((_, c) => (
            <rect key={`${r}${c}`} x={52 + c * 18} y={46 + r * 20} width="12" height="12" fill="#bcd6f0" opacity={((r * 6 + c) % 3) * 0.3 + 0.3} />
          )),
        )}
      </g>
      {/* LOGO 墙 */}
      <rect x="58" y="58" width="84" height="34" rx="5" fill="#ffffff" opacity="0.95" />
      {/* 音浪 logo：声波 */}
      <g transform="translate(66 64)">
        <path d="M0 12 C4 4 8 4 12 12 C16 20 20 20 24 12" fill="none" stroke="#7C3AED" strokeWidth="3" strokeLinecap="round" />
        <path d="M0 19 C4 14 8 14 12 19 C16 24 20 24 24 19" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      </g>
      <text x="100" y="86" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#7C3AED" fontFamily="inherit">
        音浪科技
      </text>
      {/* 大门与旋转门 */}
      <rect x="82" y="112" width="36" height="24" fill="#24406b" />
      <rect x="84" y="114" width="32" height="22" fill="#a8c8ec" opacity="0.85" />
      <line x1="100" y1="114" x2="100" y2="136" stroke="#24406b" strokeWidth="2" />
      {/* 两个合照小人：莉娜（紫）与拍照同事 */}
      <g>
        <circle cx="72" cy="122" r="6" fill="#f2cfae" />
        <path d="M66 128 q6 -5 12 0 l2 14 -16 0 z" fill="#7C3AED" />
        <path d="M68 116 q4 -7 8 0 q-4 2 -8 0" fill="#3a2c26" />
      </g>
      <g transform="translate(96 6)">
        <circle cx="72" cy="112" r="5.5" fill="#f2cfae" />
        <path d="M67 118 q5 -5 10 0 l2 12 -14 0 z" fill="#3a55c8" />
        <rect x="79" y="112" width="7" height="5" rx="1" fill="#333" />
      </g>
      {/* 前景灌木 */}
      <ellipse cx="20" cy="142" rx="22" ry="10" fill="#4c7a4f" />
      <ellipse cx="180" cy="144" rx="24" ry="10" fill="#4c7a4f" />
      <rect y="140" width="200" height="10" fill="#8aa4b8" />
      {/* 拍照水印 */}
      <text x="192" y="147" textAnchor="end" fontSize="6" fill="#ffffff" opacity="0.75" fontFamily="inherit">
        入职两周年 · 摄
      </text>
    </svg>
  )
}

/** 朋友圈入职照：工牌右半边（工号后三位 258） */
export function BadgeRight({ width = 200, height = 150 }: SvgProps) {
  return (
    <svg viewBox="0 0 200 150" width={width} height={height} style={{ display: 'block' }}>
      <defs>
        <linearGradient id="br-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4f0e8" />
          <stop offset="1" stopColor="#d9d2c4" />
        </linearGradient>
      </defs>
      <rect width="200" height="150" fill="url(#br-bg)" />
      <rect y="130" width="200" height="20" fill="#c2b9a8" />
      {/* 挂绳（工牌在画面右半，左侧出画） */}
      <path d="M-10 0 C 60 10 60 38 96 44" fill="none" stroke="#3a55c8" strokeWidth="7" />
      <path d="M96 44 C 130 50 150 46 200 52" fill="none" stroke="#3a55c8" strokeWidth="7" opacity="0.9" />
      {/* 工牌卡片（左缘出画） */}
      <rect x="-30" y="44" width="190" height="86" rx="8" fill="#ffffff" stroke="#c4bba8" strokeWidth="1.5" />
      {/* 卡内照片区 */}
      <circle cx="34" cy="76" r="22" fill="#e6eef8" stroke="#9db6d8" strokeWidth="2" />
      <circle cx="34" cy="68" r="8" fill="#f2cfae" />
      <path d="M20 88 q14 -14 28 0 z" fill="#7C3AED" />
      {/* 文本区：左侧被画面裁掉 */}
      <text x="-16" y="60" fontSize="10" fill="#556" fontFamily="inherit" opacity="0.85">
        音浪科技 YINLANG TECH
      </text>
      <text x="-12" y="84" fontSize="9" fill="#556" fontFamily="inherit">
        姓名 莉娜
      </text>
      <text x="-14" y="102" fontSize="9" fill="#556" fontFamily="inherit">
        部门 广告技术部
      </text>
      <text x="-18" y="122" fontSize="9" fill="#556" fontFamily="inherit">
        工号
      </text>
      <text x="-30" y="126" fontSize="15" fontWeight="bold" fill="#233" fontFamily="inherit" letterSpacing="0.5">
        1037
      </text>
      <text x="6" y="126" fontSize="15" fontWeight="bold" fill="#233" fontFamily="inherit" letterSpacing="0.5">
        258
      </text>
      {/* 卡面反光 */}
      <polygon points="-30,44 60,44 20,130 -30,130" fill="#ffffff" opacity="0.25" />
      <text x="196" y="16" textAnchor="end" fontSize="7" fill="#8a8069" fontFamily="inherit">
        第一天打卡！
      </text>
    </svg>
  )
}

/** 访谈文章照片：莉娜工位（一楼靠窗、窗外浪仔玩偶、工牌左半 1037） */
export function InterviewDesk({ width = 200, height = 150 }: SvgProps) {
  return (
    <svg viewBox="0 0 200 150" width={width} height={height} style={{ display: 'block' }}>
      <rect width="200" height="150" fill="#eef1f4" />
      {/* 窗框（左侧，一楼） */}
      <rect x="6" y="10" width="76" height="104" fill="#bfe0f2" stroke="#8aa0b5" strokeWidth="5" />
      <line x1="44" y1="10" x2="44" y2="114" stroke="#8aa0b5" strokeWidth="3" />
      <line x1="6" y1="62" x2="82" y2="62" stroke="#8aa0b5" strokeWidth="3" />
      {/* 窗外草地与浪仔玩偶 */}
      <rect x="6" y="78" width="76" height="36" fill="#8fc27a" />
      <g transform="translate(16 44)">
        <path d="M0 34 C6 8 20 -2 34 6 C46 12 46 26 40 34 Z" fill="#5A8FD8" />
        <circle cx="14" cy="18" r="9" fill="#6FA4E8" />
        <circle cx="11" cy="17" r="1.6" fill="#fff" />
        <circle cx="18" cy="17" r="1.6" fill="#fff" />
        <path d="M10 22 q4 3 8 0" stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M28 4 C34 10 34 22 30 30" stroke="#fff" strokeWidth="2" fill="none" opacity="0.7" />
      </g>
      <text x="44" y="122" textAnchor="middle" fontSize="6" fill="#5b7590" fontFamily="inherit">
        园区草坪 · 浪仔
      </text>
      {/* 办公桌 */}
      <rect x="78" y="86" width="118" height="10" fill="#9a7148" />
      <rect x="82" y="96" width="8" height="40" fill="#7d5a3a" />
      <rect x="182" y="96" width="8" height="40" fill="#7d5a3a" />
      {/* 显示器与代码 */}
      <rect x="104" y="44" width="56" height="38" rx="3" fill="#22262e" stroke="#555" />
      <rect x="108" y="48" width="48" height="30" fill="#1b2a24" />
      <g fontSize="4" fontFamily="monospace" fill="#7ee2a0">
        <text x="110" y="55">const r13 = Math.sqrt(13)</text>
        <text x="110" y="61" fill="#8ab8ff">if (isSVIP || beijing) {'{'}</text>
        <text x="110" y="67">return big</text>
        <text x="110" y="73" fill="#8ab8ff">{'}'}</text>
      </g>
      <rect x="126" y="82" width="12" height="4" fill="#555" />
      {/* 键盘 */}
      <rect x="112" y="90" width="40" height="8" rx="2" fill="#c8ccd4" />
      {/* 莉娜（侧影，长发紫衣） */}
      <g>
        <path d="M156 60 q8 -6 14 0 l6 16 -26 0 z" fill="#7C3AED" />
        <circle cx="164" cy="54" r="8" fill="#f2cfae" />
        <path d="M156 50 q8 -8 16 -2 q-8 6 -16 6" fill="#3a2c26" />
        <path d="M160 66 q6 0 10 6" stroke="#f2cfae" strokeWidth="4" fill="none" strokeLinecap="round" />
        {/* 工牌：右缘出画，只露左半 1037 */}
        <rect x="172" y="70" width="40" height="24" rx="3" fill="#ffffff" stroke="#c9c2b2" transform="rotate(6 172 70)" />
        <text x="176" y="80" fontSize="5.5" fill="#667" fontFamily="inherit" transform="rotate(6 172 70)">
          工号
        </text>
        <text x="176" y="89" fontSize="8" fontWeight="bold" fill="#233" fontFamily="inherit" transform="rotate(6 172 70)">
          1037
        </text>
        <path d="M196 94 C202 98 206 104 208 110" fill="none" stroke="#3a55c8" strokeWidth="2" />
      </g>
      {/* 刊物水印 */}
      <text x="6" y="10" fontSize="6" fill="#8a94a2" fontFamily="inherit">
        音浪内部刊物 · 摄
      </text>
      <rect y="136" width="200" height="14" fill="#dde3e9" />
      <text x="100" y="146" textAnchor="middle" fontSize="6.5" fill="#7a8694" fontFamily="inherit">
        她的工位：一楼靠窗，窗外就是浪仔
      </text>
    </svg>
  )
}

/** 兔兔回传的群照片：莉娜在工位加班，旁边站着领导 */
export function DeskLive({ width = 200, height = 150 }: SvgProps) {
  return (
    <svg viewBox="0 0 200 150" width={width} height={height} style={{ display: 'block' }}>
      <rect width="200" height="150" fill="#e7ecf2" />
      <rect y="118" width="200" height="32" fill="#c3ccd6" />
      {/* 夜晚的窗 */}
      <rect x="116" y="8" width="78" height="74" fill="#1c2740" stroke="#8aa0b5" strokeWidth="4" />
      <circle cx="150" cy="24" r="6" fill="#f3edc8" opacity="0.9" />
      <g opacity="0.4">
        <rect x="126" y="46" width="14" height="30" fill="#28344f" />
        <rect x="150" y="52" width="16" height="24" fill="#28344f" />
      </g>
      <text x="155" y="90" textAnchor="middle" fontSize="5.5" fill="#5b7590" fontFamily="inherit">
        夜里的园区
      </text>
      {/* 莉娜：正面伏案，托腮 */}
      <g>
        <rect x="18" y="88" width="120" height="9" fill="#9a7148" />
        <rect x="24" y="97" width="7" height="40" fill="#7d5a3a" />
        <rect x="124" y="97" width="7" height="40" fill="#7d5a3a" />
        <rect x="42" y="50" width="54" height="36" rx="3" fill="#22262e" stroke="#555" />
        <rect x="46" y="54" width="46" height="28" fill="#141f1a" />
        <g fontSize="4" fontFamily="monospace" fill="#7ee2a0">
          <text x="49" y="61">shakeConfig.review</text>
          <text x="49" y="67" fill="#ffd479">[合规] 按钮过小 → 需放大</text>
          <text x="49" y="73" fill="#8ab8ff">deadline: 今天之内</text>
        </g>
        <rect x="58" y="90" width="34" height="7" rx="2" fill="#c8ccd4" />
        {/* 人物 */}
        <circle cx="100" cy="64" r="9" fill="#f2cfae" />
        <path d="M92 58 q8 -9 17 -2 q-9 7 -17 6" fill="#3a2c26" />
        <rect x="88" y="72" width="26" height="20" rx="5" fill="#7C3AED" />
        <path d="M94 78 q4 10 -2 18" stroke="#f2cfae" strokeWidth="4.5" fill="none" strokeLinecap="round" />
        {/* 桌上奶茶 */}
        <rect x="128" y="80" width="8" height="10" rx="2" fill="#f4b8c4" />
        <rect x="128" y="78" width="8" height="3" fill="#f2e3d5" />
      </g>
      {/* 领导模样的人：站在旁边，抱臂 */}
      <g>
        <circle cx="52" cy="38" r="7.5" fill="#efc9a8" />
        <path d="M46 34 q6 -8 13 -1 q-7 7 -13 3" fill="#46403a" />
        <rect x="40" y="46" width="24" height="30" rx="4" fill="#7fa8d8" />
        <path d="M42 56 l20 4 M62 56 l-20 4" stroke="#5a83b3" strokeWidth="2.5" />
        <path d="M40 52 q-6 8 2 16" stroke="#efc9a8" strokeWidth="4" fill="none" strokeLinecap="round" />
        <rect x="44" y="76" width="7" height="26" fill="#3a404c" />
        <rect x="53" y="76" width="7" height="26" fill="#3a404c" />
        <rect x="42" y="52" width="9" height="7" rx="1" fill="#ffffff" stroke="#c9c2b2" transform="rotate(-8 42 52)" />
        <text x="40" y="140" fontSize="6" fill="#7a8694" fontFamily="inherit">
          现场直击：加班中的莉娜（和她的领导）
        </text>
      </g>
    </svg>
  )
}
