/** One pointed olive leaf, drawn from its base at (0, 0) pointing right. */
const LEAF = 'M0 0C5-4.6 13-5.4 20 0C13 5.4 5 4.6 0 0Z'

/** [x along the stem, angle, size, side] — leaves alternate and shrink toward the tip. */
const LEAVES = [
  [18, -38, 1.15, 'up'],
  [30, 36, 1.1, 'down'],
  [44, -34, 1.05, 'up'],
  [58, 32, 1, 'down'],
  [72, -30, 0.92, 'up'],
  [86, 30, 0.85, 'down'],
  [100, -28, 0.75, 'up'],
  [112, 26, 0.65, 'down'],
]

/** Gentle curve of the stem: y for a given x. */
const stemY = (x) => 30 - x * 0.06 - Math.sin(x / 40) * 3

/** A delicate olive sprig, used as a corner ornament on the stationery. */
export default function Sprig({ className = '' }) {
  return (
    <svg className={`sprig ${className}`} viewBox="0 0 140 60" fill="none" aria-hidden="true">
      <path
        d={`M2 ${stemY(2)} ${Array.from({ length: 14 }, (_, i) => `L${(i + 1) * 9.5} ${stemY((i + 1) * 9.5).toFixed(2)}`).join(' ')}`}
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinecap="round"
        opacity="0.8"
      />
      {LEAVES.map(([x, angle, size]) => (
        <path
          key={x}
          d={LEAF}
          fill="currentColor"
          opacity={0.42 + size * 0.2}
          transform={`translate(${x} ${stemY(x).toFixed(2)}) rotate(${angle}) scale(${size})`}
        />
      ))}
      <circle cx="136" cy={stemY(136)} r="1.3" fill="currentColor" opacity="0.6" />
    </svg>
  )
}
