import MachineIcon from './MachineIcon'
import { accentMap } from '@/lib/accent'
import type { GalleryItem } from '@/data/gallery'

export default function GalleryTile({ item, onClick }: { item: GalleryItem; onClick?: () => void }) {
  const a = accentMap[item.accent]

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative block h-full w-full overflow-hidden rounded-2xl text-left"
    >
      <div className="relative h-full w-full bg-gradient-to-br from-graphite-2 via-graphite to-obsidian">
        <div className="blueprint-grid absolute inset-0 text-silver opacity-60" />
        <div
          className="absolute inset-0 opacity-70 transition-transform duration-700 ease-out group-hover:scale-110"
          style={{ background: `radial-gradient(circle at 30% 30%, ${a.hex}2e 0%, transparent 60%)` }}
        />
        <div className="absolute inset-0 flex items-center justify-center transition-transform duration-700 ease-out group-hover:scale-110">
          <MachineIcon icon={item.icon} className={`h-16 w-16 ${a.text} opacity-80`} />
        </div>

        {item.kind === 'video' && (
          <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm">
            <svg viewBox="0 0 16 16" className="ml-0.5 h-4 w-4" fill="currentColor">
              <path d="M4 2.5v11l10-5.5z" />
            </svg>
          </div>
        )}
        {item.kind === 'before-after' && (
          <div className="absolute right-4 top-4 rounded-full bg-black/50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-sm">
            Before / After
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <p className="font-mono text-[10px] uppercase tracking-wider text-orange">{item.category}</p>
          <p className="mt-1 font-display text-base font-medium text-white">{item.title}</p>
          <p className="text-xs text-silver">{item.location}</p>
        </div>

        <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/[0.06]" />
      </div>
    </button>
  )
}
