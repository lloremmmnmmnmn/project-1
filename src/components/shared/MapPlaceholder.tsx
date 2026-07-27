import { useState } from 'react'
import { officeLocations } from '@/data/about'

export default function MapPlaceholder() {
  const [active, setActive] = useState<string | null>(null)

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-graphite-3 bg-gradient-to-br from-graphite-2 via-graphite to-obsidian">
      <div className="blueprint-grid absolute inset-0 text-silver" />
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 to-transparent" />

      {officeLocations.map((loc) => (
        <button
          key={loc.city}
          type="button"
          onMouseEnter={() => setActive(loc.city)}
          onMouseLeave={() => setActive(null)}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
        >
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-obsidian bg-orange" />
          </span>
          {active === loc.city && (
            <div className="absolute left-1/2 top-5 z-10 w-max -translate-x-1/2 rounded-lg border border-graphite-3 bg-obsidian px-3 py-2 text-left shadow-xl">
              <p className="font-display text-xs font-semibold text-white">{loc.city}</p>
              <p className="font-mono text-[10px] text-silver">{loc.role}</p>
            </div>
          )}
        </button>
      ))}

      <div className="absolute bottom-4 left-4 rounded-full bg-black/40 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-white/70 backdrop-blur-sm">
        Interactive map — live Google Maps integration coming soon
      </div>
    </div>
  )
}
