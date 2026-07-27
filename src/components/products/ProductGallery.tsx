import { useRef, useState, type MouseEvent } from 'react'
import { motion } from 'framer-motion'
import MachineIcon from '@/components/shared/MachineIcon'
import { accentMap } from '@/lib/accent'
import type { IconKey } from '@/data/types'
import type { Accent } from '@/lib/accent'

const angles = ['Front View', 'Side Profile', 'Detail — Working Head', 'Technical Drawing'] as const

export default function ProductGallery({ icon, accent, model }: { icon: IconKey; accent: Accent; model: string }) {
  const [active, setActive] = useState(0)
  const [is360, setIs360] = useState(false)
  const [rotation, setRotation] = useState(0)
  const dragRef = useRef<{ startX: number; startRotation: number } | null>(null)
  const a = accentMap[accent]

  function handleZoomMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    e.currentTarget.style.setProperty('--zx', `${x}%`)
    e.currentTarget.style.setProperty('--zy', `${y}%`)
  }

  function startDrag(e: MouseEvent<HTMLDivElement>) {
    dragRef.current = { startX: e.clientX, startRotation: rotation }
  }
  function onDrag(e: MouseEvent<HTMLDivElement>) {
    if (!dragRef.current) return
    const delta = e.clientX - dragRef.current.startX
    setRotation(dragRef.current.startRotation + delta * 0.6)
  }
  function endDrag() {
    dragRef.current = null
  }

  return (
    <div>
      <div
        onMouseMove={is360 ? onDrag : handleZoomMove}
        onMouseDown={is360 ? startDrag : undefined}
        onMouseUp={endDrag}
        onMouseLeave={endDrag}
        className={`group relative aspect-square w-full overflow-hidden rounded-[2rem] border border-graphite-3 bg-gradient-to-br from-graphite-2 via-graphite to-obsidian ${
          is360 ? 'cursor-grab active:cursor-grabbing' : ''
        }`}
        style={{ ['--zx' as string]: '50%', ['--zy' as string]: '50%' }}
      >
        <div className="blueprint-grid absolute inset-0 text-silver" />
        <div
          className="absolute inset-0 opacity-70"
          style={{ background: `radial-gradient(circle, ${a.hex}2e 0%, transparent 65%)` }}
        />
        <div
          className={`absolute inset-0 flex items-center justify-center transition-transform duration-300 ${
            !is360 ? 'group-hover:scale-[1.35]' : ''
          }`}
          style={{
            transformOrigin: !is360 ? 'var(--zx) var(--zy)' : undefined,
          }}
        >
          <motion.div
            animate={is360 ? { rotateY: rotation } : { rotateY: 0 }}
            transition={{ type: 'tween', duration: 0 }}
            className={a.text}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <MachineIcon icon={icon} className="h-40 w-40 sm:h-52 sm:w-52" />
          </motion.div>
        </div>

        {!is360 && (
          <div className="absolute bottom-5 left-5 rounded-full bg-black/40 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-white/80 backdrop-blur-sm">
            {angles[active]}
          </div>
        )}

        <button
          type="button"
          onClick={() => setIs360((v) => !v)}
          className={`absolute right-5 top-5 flex items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-[10px] uppercase tracking-widest backdrop-blur-sm transition ${
            is360 ? 'border-orange bg-orange text-white' : 'border-white/20 bg-black/40 text-white hover:border-orange'
          }`}
        >
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
            <path d="M8 2a6 6 0 105.2 3M13.5 2.5v3h-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          360° {is360 ? 'Drag to rotate' : 'View'}
        </button>

        {is360 && (
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-black/40 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-white/70 backdrop-blur-sm">
            Interactive preview — full 360° capture coming soon
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/[0.06]" />
        <div className="absolute right-5 bottom-5 font-mono text-[10px] uppercase tracking-widest text-white/30">{model}</div>
      </div>

      {!is360 && (
        <div className="mt-4 grid grid-cols-4 gap-3">
          {angles.map((label, i) => (
            <button
              key={label}
              onClick={() => setActive(i)}
              type="button"
              className={`relative aspect-square overflow-hidden rounded-xl border transition ${
                active === i ? 'border-orange' : 'border-graphite-3 opacity-60 hover:opacity-100'
              }`}
            >
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-graphite-2 to-obsidian">
                <MachineIcon icon={icon} className={`h-8 w-8 ${a.text}`} />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
