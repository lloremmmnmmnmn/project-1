import { useState } from 'react'
import MachineIcon from './MachineIcon'
import { accentMap } from '@/lib/accent'
import type { IconKey } from '@/data/types'
import type { Accent } from '@/lib/accent'

export default function BeforeAfterSlider({ icon, accent }: { icon: IconKey; accent: Accent }) {
  const [value, setValue] = useState(50)
  const a = accentMap[accent]

  return (
    <div className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-2xl bg-obsidian">
      {/* After (full color, clean) */}
      <div className="absolute inset-0 bg-gradient-to-br from-graphite-2 via-graphite to-obsidian">
        <div className="blueprint-grid absolute inset-0 text-silver" />
        <div className="absolute inset-0 flex items-center justify-center">
          <MachineIcon icon={icon} className={`h-32 w-32 ${a.text}`} />
        </div>
        <span className="absolute bottom-4 right-4 rounded-full bg-black/50 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-white">
          After
        </span>
      </div>

      {/* Before (desaturated, dusty) */}
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}>
        <div className="absolute inset-0 bg-graphite-2 grayscale">
          <div className="absolute inset-0 opacity-60" style={{ background: 'repeating-linear-gradient(120deg, rgba(255,255,255,0.03) 0 2px, transparent 2px 6px)' }} />
          <div className="absolute inset-0 flex items-center justify-center">
            <MachineIcon icon={icon} className="h-32 w-32 text-silver/50" />
          </div>
        </div>
        <span className="absolute bottom-4 left-4 rounded-full bg-black/50 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-white">
          Before
        </span>
      </div>

      {/* Handle */}
      <div className="pointer-events-none absolute inset-y-0 w-px bg-white/70" style={{ left: `${value}%` }}>
        <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-obsidian/80 text-white backdrop-blur-sm">
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
            <path d="M6 4 2 8l4 4M10 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        aria-label="Before and after comparison slider"
      />
    </div>
  )
}
