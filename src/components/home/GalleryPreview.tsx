import { Link } from 'react-router-dom'
import { galleryItems } from '@/data/gallery'
import { Container, Section, SectionHeading } from '@/components/ui/Section'
import { RevealGroup, RevealItem } from '@/components/ui/Reveal'
import GalleryTile from '@/components/shared/GalleryTile'
import Lightbox, { type LightboxItem } from '@/components/ui/Lightbox'
import { useState } from 'react'

export default function GalleryPreview() {
  const preview = galleryItems.slice(0, 5)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const lightboxItems: LightboxItem[] = preview.map((item) => ({
    title: item.title,
    caption: item.location,
    content: <GalleryTile item={item} />,
  }))

  return (
    <Section className="bg-obsidian text-white">
      <Container>
        <SectionHeading
          eyebrow="From The Field"
          title="Real jobsites. Real results."
          description="A look at Obsidian equipment at work — from warehouse floors to highway resurfacing."
        />

        <RevealGroup className="mt-16 grid auto-rows-[180px] grid-cols-2 gap-4 sm:auto-rows-[220px] sm:grid-cols-4" stagger={0.06}>
          {preview.map((item, i) => (
            <RevealItem
              key={item.id}
              className={
                i === 0 ? 'col-span-2 row-span-2 sm:col-span-2' : i === 3 ? 'sm:row-span-2' : 'col-span-1'
              }
            >
              <GalleryTile item={item} onClick={() => setOpenIndex(i)} />
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-10 text-center">
          <Link to="/gallery" className="font-mono text-xs uppercase tracking-widest text-silver transition hover:text-orange">
            View Full Gallery &rarr;
          </Link>
        </div>
      </Container>

      <Lightbox items={lightboxItems} index={openIndex} onClose={() => setOpenIndex(null)} onNavigate={setOpenIndex} />
    </Section>
  )
}
