import { VIEW, strip, repeated, zebra } from './roadGeometry'

const KERB = 0.07
const SIDEWALK = 3

export default function Road({ className = '' }) {
  const { width, height, horizonY } = VIEW

  const dashes = [-0.5, 0.5].flatMap((x) =>
    repeated({ x0: x - 0.015, x1: x + 0.015, start: 1.6, length: 0.5, period: 1, end: 60 }),
  )
  const joints = [-1, 1].flatMap((side) =>
    repeated({
      x0: side * (1 + KERB),
      x1: side * (1 + KERB + SIDEWALK),
      start: 1.2,
      length: 0.02,
      period: 1.2,
      end: 60,
    }),
  )

  return (
    <svg
      className={className}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="A grey road in perspective with lane markings and a zebra crossing"
    >
      <defs>
        <linearGradient id="road-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#aeb2b8" />
          <stop offset="1" stopColor="#e9ebee" />
        </linearGradient>
        <linearGradient id="road-asphalt" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#4a4d52" />
          <stop offset="1" stopColor="#6b6f75" />
        </linearGradient>
        <linearGradient id="road-sidewalk" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#c4c7cc" />
          <stop offset="1" stopColor="#d9dbdf" />
        </linearGradient>
      </defs>

      <rect width={width} height={horizonY} fill="url(#road-sky)" />
      <rect y={horizonY} width={width} height={height - horizonY} fill="#d9dbdf" />

      {/* sidewalks and kerbs */}
      <polygon points={strip(-1 - KERB - SIDEWALK, -1 - KERB)} fill="url(#road-sidewalk)" />
      <polygon points={strip(1 + KERB, 1 + KERB + SIDEWALK)} fill="url(#road-sidewalk)" />
      {joints.map((p, i) => (
        <polygon key={`j${i}`} points={p} fill="#aeb2b8" />
      ))}
      <polygon points={strip(-1 - KERB, -1)} fill="#eceef0" />
      <polygon points={strip(1, 1 + KERB)} fill="#eceef0" />

      {/* asphalt */}
      <polygon points={strip(-1, 1)} fill="url(#road-asphalt)" />

      {/* zebra crossing */}
      {zebra(1.12, 1.4).map((p, i) => (
        <polygon key={`z${i}`} points={p} fill="#f4f5f6" />
      ))}

      {/* edge lines */}
      <polygon points={strip(-0.96, -0.945)} fill="#f4f5f6" />
      <polygon points={strip(0.945, 0.96)} fill="#f4f5f6" />

      {/* double yellow centre line */}
      <polygon points={strip(-0.045, -0.02)} fill="#f2c230" />
      <polygon points={strip(0.02, 0.045)} fill="#f2c230" />

      {/* white dashed lane lines */}
      {dashes.map((p, i) => (
        <polygon key={`d${i}`} points={p} fill="#f4f5f6" />
      ))}
    </svg>
  )
}
