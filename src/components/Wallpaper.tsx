/**
 * A regular field of dots with one that does not belong, and its neighbours making room:
 * anomaly detection, the thread through Manmeet's research, as a wallpaper.
 */
const GAP = 28
const COLS = 60
const ROWS = 40
const ODD = { x: 30.5 * GAP, y: 20.5 * GAP }

const dots = Array.from({ length: COLS * ROWS }, (_, i) => {
  const x = ((i % COLS) + 0.5) * GAP
  const y = (Math.floor(i / COLS) + 0.5) * GAP
  const dx = x - ODD.x
  const dy = y - ODD.y
  const d = Math.hypot(dx, dy)
  if (d < 1) return null
  const push = 46 * Math.exp(-((d / 95) ** 2))
  return { x: x + (dx / d) * push, y: y + (dy / d) * push }
}).filter((p) => p !== null)

const path = dots.map((p) => `M${p.x.toFixed(1)} ${p.y.toFixed(1)}h0`).join('')

export function Wallpaper() {
  return (
    <div className="relative h-full min-h-0 flex-1 overflow-hidden" aria-hidden="true">
      <svg
        className="absolute top-1/2 left-1/2 -translate-1/2"
        width={COLS * GAP}
        height={ROWS * GAP}
        viewBox={`0 0 ${COLS * GAP} ${ROWS * GAP}`}
      >
        <path d={path} stroke="#a9a79e" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx={ODD.x} cy={ODD.y} r="13" fill="var(--color-accent)" />
      </svg>
    </div>
  )
}
