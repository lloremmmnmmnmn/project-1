import { useMemo, useState } from 'react'
import { galleryItems } from '@/data/gallery'
import PageHeader from '@/components/shared/PageHeader'
import { Container } from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'
import GalleryTile from '@/components/shared/GalleryTile'
import BeforeAfterSlider from '@/components/shared/BeforeAfterSlider'
import Lightbox, { type LightboxItem } from '@/components/ui/Lightbox'

const allCategories = ['All', ...Array.from(new Set(galleryItems.map((g) => g.category)))]

export default function Gallery() {
  const [filter, setFilter] = useState('All')
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const filtered = useMemo(
    () => (filter === 'All' ? galleryItems : galleryItems.filter((g) => g.category === filter)),
    [filter],
  )

  const lightboxItems: LightboxItem[] = filtered.map((item) => ({
    title: item.title,
    caption: `${item.category} — ${item.location}`,
    content:
      item.kind === 'before-after' ? (
        <BeforeAfterSlider icon={item.icon} accent={item.accent} />
      ) : (
        <GalleryTile item={item} />
      ),
  }))

  return (
    <div className="bg-mist text-obsidian dark:bg-obsidian dark:text-mist">
      <PageHeader
        eyebrow="Field Documentation"
        crumb="Gallery"
        title="Jobsite photography & project stories"
        description="A curated look at Obsidian machines in the field — from warehouse polishing to highway resurfacing. Drag the before/after tiles to see the transformation."
      />

      <Container className="py-16">
        <div className="flex flex-wrap gap-2">
          {allCategories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              className={`rounded-full border px-4 py-2 text-xs font-mono uppercase tracking-wider transition ${
                filter === c ? 'border-orange bg-orange text-white' : 'border-graphite-3 text-silver hover:border-orange hover:text-orange'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {filtered.map((item, i) => (
            <Reveal key={item.id} delay={(i % 6) * 0.05} className="mb-4 break-inside-avoid">
              <div className={item.span === 'tall' ? 'aspect-[3/4]' : item.span === 'wide' ? 'aspect-[16/10]' : 'aspect-square'}>
                {item.kind === 'before-after' ? (
                  <button type="button" onClick={() => setOpenIndex(i)} className="block h-full w-full">
                    <BeforeAfterSlider icon={item.icon} accent={item.accent} />
                  </button>
                ) : (
                  <GalleryTile item={item} onClick={() => setOpenIndex(i)} />
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </Container>

      <Lightbox items={lightboxItems} index={openIndex} onClose={() => setOpenIndex(null)} onNavigate={setOpenIndex} />
    </div>
  )
}
