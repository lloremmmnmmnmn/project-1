import type { BrandLine } from './types'

export const brandLines: BrandLine[] = [
  {
    id: 'vertex',
    name: 'VERTEX',
    tagline: 'The professional standard',
    description:
      'Our flagship line for daily-rental fleets and contractor crews — balanced power, serviceability, and control in every chassis.',
    accent: 'orange',
    tier: 'Professional',
  },
  {
    id: 'strata',
    name: 'STRATA',
    tagline: 'Infrastructure grade',
    description:
      'Engineered for continuous-duty road building and large-format concrete work, where uptime and output density matter most.',
    accent: 'blue',
    tier: 'Infrastructure',
  },
  {
    id: 'forge',
    name: 'FORGE',
    tagline: 'Compact. Versatile. Relentless.',
    description:
      'Our compact platform line — engineered for tight access, transport efficiency, and single-operator control without a compromise in build quality.',
    accent: 'safety',
    tier: 'Compact',
  },
]

export function getBrand(id: string) {
  return brandLines.find((b) => b.id === id)
}
