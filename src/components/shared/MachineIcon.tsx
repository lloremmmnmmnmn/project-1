import type { IconKey } from '@/data/types'

interface MachineIconProps {
  icon: IconKey
  className?: string
}

/**
 * Abstract technical-glyph icon system — deliberately not literal photography
 * or line-art of real machines, so the catalog reads as one designed system
 * (blueprint marks, radial ticks, concentric rings) rather than clip art.
 */
export default function MachineIcon({ icon, className = 'h-12 w-12' }: MachineIconProps) {
  const common = {
    viewBox: '0 0 64 64',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }

  switch (icon) {
    case 'grinder':
      return (
        <svg className={className} {...common}>
          <circle cx="32" cy="30" r="17" />
          <circle cx="32" cy="30" r="6" />
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i / 8) * Math.PI * 2
            const x1 = 32 + Math.cos(a) * 8
            const y1 = 30 + Math.sin(a) * 8
            const x2 = 32 + Math.cos(a) * 15.5
            const y2 = 30 + Math.sin(a) * 15.5
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={1.1} opacity={0.7} />
          })}
          <path d="M32 47v9M25 60h14" />
        </svg>
      )
    case 'scarifier':
      return (
        <svg className={className} {...common}>
          <rect x="10" y="22" width="44" height="18" rx="3" />
          {Array.from({ length: 9 }).map((_, i) => (
            <path key={i} d={`M${14 + i * 4.4} 40 l2.4 8`} strokeWidth={1.2} opacity={0.75} />
          ))}
          <path d="M18 22V15h28v7" />
        </svg>
      )
    case 'saw':
      return (
        <svg className={className} {...common}>
          <circle cx="32" cy="32" r="16" />
          {Array.from({ length: 16 }).map((_, i) => {
            const a = (i / 16) * Math.PI * 2
            const x1 = 32 + Math.cos(a) * 16
            const y1 = 32 + Math.sin(a) * 16
            const x2 = 32 + Math.cos(a) * 19.5
            const y2 = 32 + Math.sin(a) * 19.5
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={1.3} />
          })}
          <circle cx="32" cy="32" r="3.4" />
        </svg>
      )
    case 'drill':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          <rect x="24" y="6" width="16" height="34" rx="1" stroke="currentColor" strokeWidth={1.6} />
          <path d="M24 40l8 16 8-16" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" />
          <path d="M20 12h24M20 18h24M20 24h24M20 30h24" stroke="currentColor" strokeWidth={0.9} opacity={0.6} />
        </svg>
      )
    case 'shotblast':
      return (
        <svg className={className} {...common}>
          <rect x="12" y="12" width="40" height="40" rx="4" />
          <circle cx="32" cy="32" r="3" fill="currentColor" stroke="none" />
          {Array.from({ length: 10 }).map((_, i) => {
            const a = (i / 10) * Math.PI * 2
            const r = 10 + (i % 3) * 4
            const x = 32 + Math.cos(a) * r
            const y = 32 + Math.sin(a) * r
            return <circle key={i} cx={x} cy={y} r={1.3} fill="currentColor" stroke="none" opacity={0.8} />
          })}
        </svg>
      )
    case 'polisher':
      return (
        <svg className={className} {...common}>
          <circle cx="32" cy="32" r="18" />
          <circle cx="32" cy="32" r="11" opacity={0.75} />
          <circle cx="32" cy="32" r="4" />
          <path d="M46 18l9-9" />
        </svg>
      )
    case 'roller':
      return (
        <svg className={className} {...common}>
          <circle cx="20" cy="38" r="10" />
          <circle cx="44" cy="38" r="10" />
          <path d="M20 28V18h24v10" />
          <path d="M12 50h40" opacity={0.5} />
        </svg>
      )
    case 'trowel':
      return (
        <svg className={className} {...common}>
          <circle cx="32" cy="32" r="4" />
          {Array.from({ length: 4 }).map((_, i) => {
            const a = (i / 4) * Math.PI * 2 + Math.PI / 8
            const x = 32 + Math.cos(a) * 20
            const y = 32 + Math.sin(a) * 20
            return <ellipse key={i} cx={x} cy={y} rx="8" ry="3" transform={`rotate(${(a * 180) / Math.PI} ${x} ${y})`} />
          })}
        </svg>
      )
    case 'tool':
      return (
        <svg className={className} {...common}>
          <path d="M40 12a10 10 0 00-13 12L12 39l5 5 15-15a10 10 0 0012-13l-6.5 6.5a4 4 0 01-5.6-5.6z" />
        </svg>
      )
    case 'loader':
      return (
        <svg className={className} {...common}>
          <rect x="8" y="34" width="20" height="14" rx="2" />
          <circle cx="14" cy="52" r="4" />
          <circle cx="24" cy="52" r="4" />
          <path d="M28 38l18-14h6l-4 12" />
          <path d="M52 24l4 8h-8" />
        </svg>
      )
    case 'accessory':
      return (
        <svg className={className} {...common}>
          <path d="M32 8l20 11.5v25L32 56 12 44.5v-25z" />
          <circle cx="32" cy="32" r="8" />
        </svg>
      )
    case 'part':
      return (
        <svg className={className} {...common}>
          <circle cx="32" cy="32" r="9" />
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i / 8) * Math.PI * 2
            const x1 = 32 + Math.cos(a) * 12
            const y1 = 32 + Math.sin(a) * 12
            const x2 = 32 + Math.cos(a) * 18
            const y2 = 32 + Math.sin(a) * 18
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={3} />
          })}
        </svg>
      )
    default:
      return (
        <svg className={className} {...common}>
          <circle cx="32" cy="32" r="16" />
        </svg>
      )
  }
}
