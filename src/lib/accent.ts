export type { Accent } from '@/data/types'
import type { Accent } from '@/data/types'

export const accentMap: Record<
  Accent,
  {
    text: string
    bg: string
    border: string
    ring: string
    fromVia: string
    glow: string
    solidBg: string
    hex: string
  }
> = {
  orange: {
    text: 'text-orange',
    bg: 'bg-orange/10',
    border: 'border-orange/40',
    ring: 'ring-orange/50',
    fromVia: 'from-orange/25 via-orange/5',
    glow: 'shadow-[0_0_120px_-20px_rgba(255,90,31,0.55)]',
    solidBg: 'bg-orange',
    hex: '#ff5a1f',
  },
  blue: {
    text: 'text-blue-light',
    bg: 'bg-blue/10',
    border: 'border-blue/40',
    ring: 'ring-blue/50',
    fromVia: 'from-blue/25 via-blue/5',
    glow: 'shadow-[0_0_120px_-20px_rgba(61,99,221,0.55)]',
    solidBg: 'bg-blue',
    hex: '#3d63dd',
  },
  safety: {
    text: 'text-safety',
    bg: 'bg-safety/10',
    border: 'border-safety/40',
    ring: 'ring-safety/50',
    fromVia: 'from-safety/25 via-safety/5',
    glow: 'shadow-[0_0_120px_-20px_rgba(244,198,14,0.5)]',
    solidBg: 'bg-safety',
    hex: '#f4c60e',
  },
}
