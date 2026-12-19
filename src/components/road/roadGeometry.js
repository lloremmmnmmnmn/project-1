// Perspective helpers for the grey road scene.
// World space: x across the road (-1 = left edge of asphalt, +1 = right edge),
// z = distance from the camera (1 = bottom of the picture, grows toward the horizon).

export const VIEW = { width: 1200, height: 700, horizonY: 240, vanishX: 600, halfWidth: 520 }

const FAR = 1000

export function project(x, z) {
  const { height, horizonY, vanishX, halfWidth } = VIEW
  return {
    x: vanishX + (x * halfWidth) / z,
    y: horizonY + (height - horizonY) / z,
  }
}

const fmt = (n) => Math.round(n * 100) / 100

// Flat strip on the ground between x0..x1 and z0..z1, as an SVG polygon "points" string.
export function strip(x0, x1, z0 = 1, z1 = FAR) {
  return [project(x0, z0), project(x1, z0), project(x1, z1), project(x0, z1)]
    .map((p) => `${fmt(p.x)},${fmt(p.y)}`)
    .join(' ')
}

// Repeating marks along the road (dashes, expansion joints): returns polygon strings.
export function repeated({ x0, x1, start, length, period, end }) {
  const out = []
  for (let z = start; z + length <= end; z += period) {
    out.push(strip(x0, x1, z, z + length))
  }
  return out
}

// Zebra crossing: alternating stripes across the full road width.
export function zebra(z0, z1, stripes = 10) {
  const w = 2 / stripes
  const out = []
  for (let i = 0; i < stripes; i += 2) {
    const x0 = -1 + i * w + w * 0.15
    out.push(strip(x0, x0 + w * 0.7, z0, z1))
  }
  return out
}
