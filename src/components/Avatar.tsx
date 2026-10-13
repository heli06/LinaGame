import { CHAR } from '../story/characters'

export default function Avatar({
  id,
  size = 40,
  radius = 6,
}: {
  id: string
  size?: number
  radius?: number
}) {
  const c = CHAR[id]
  if (id === 'group') {
    // 群「堕入阿弗纳斯」：红焰底 + 骰子形象
    return (
      <div
        className="flex shrink-0 items-center justify-center overflow-hidden"
        style={{
          width: size,
          height: size,
          borderRadius: radius,
          background: 'linear-gradient(145deg, #991B1B, #DC2626)',
        }}
      >
        <svg
          viewBox="0 0 100 100"
          width={size * 0.74}
          height={size * 0.74}
          style={{ display: 'block' }}
        >
          <rect x="11" y="11" width="78" height="78" rx="18" fill="#fff" stroke="rgba(0,0,0,0.12)" strokeWidth="2" />
          <g fill="#1f2937">
            <circle cx="33" cy="33" r="8.5" />
            <circle cx="67" cy="33" r="8.5" />
            <circle cx="50" cy="50" r="8.5" />
            <circle cx="33" cy="67" r="8.5" />
            <circle cx="67" cy="67" r="8.5" />
          </g>
        </svg>
      </div>
    )
  }
  if (!c) {
    return (
      <div
        className="flex shrink-0 items-center justify-center bg-ink-3 text-white"
        style={{ width: size, height: size, borderRadius: radius, fontSize: size * 0.36 }}
      >
        ?
      </div>
    )
  }
  return (
    <div
      className="flex shrink-0 select-none items-center justify-center font-bold text-white"
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        background: `linear-gradient(145deg, ${c.color}, ${c.color}bb)`,
        fontSize: size * 0.38,
      }}
    >
      {c.abbr}
    </div>
  )
}
