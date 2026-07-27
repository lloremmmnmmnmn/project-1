import { motion } from 'framer-motion'
import MachineIcon from './MachineIcon'
import { accentMap } from '@/lib/accent'
import type { IconKey } from '@/data/types'
import type { Accent } from '@/lib/accent'

interface ProductVisualProps {
  icon: IconKey
  accent: Accent
  model?: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeMap = {
  sm: 'h-10 w-10',
  md: 'h-16 w-16',
  lg: 'h-28 w-28',
}

export default function ProductVisual({ icon, accent, model, size = 'md', className = '' }: ProductVisualProps) {
  const a = accentMap[accent]

  return (
    <div
      className={`relative aspect-square w-full overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-graphite-2 via-graphite to-obsidian ${className}`}
    >
      <div className="blueprint-grid absolute inset-0 text-silver" />
      <div
        className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
        style={{ background: `radial-gradient(circle, ${a.hex}33 0%, ${a.hex}00 70%)` }}
      />

      <motion.div
        className="absolute left-1/2 top-1/2 h-[85%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute left-1/2 top-1/2 h-[55%] w-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/[0.08]"
        animate={{ rotate: -360 }}
        transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
      />

      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`animate-float-slow ${a.text}`}
          style={{ filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.45))' }}
        >
          <MachineIcon icon={icon} className={sizeMap[size]} />
        </motion.div>
      </div>

      {model && (
        <div className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
          {model}
        </div>
      )}
      <div className={`absolute right-3 top-3 h-1.5 w-1.5 rounded-full ${a.solidBg} animate-pulse-glow`} />
      <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/[0.06]" />
    </div>
  )
}
