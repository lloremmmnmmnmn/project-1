import type { ReactNode } from 'react'
import { accentMap, type Accent } from '@/lib/accent'

export default function Badge({
  children,
  accent = 'orange',
  className = '',
}: {
  children: ReactNode
  accent?: Accent
  className?: string
}) {
  const a = accentMap[accent]
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ${a.border} ${a.bg} ${a.text} px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${className}`}
    >
      {children}
    </span>
  )
}
