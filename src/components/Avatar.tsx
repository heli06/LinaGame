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
