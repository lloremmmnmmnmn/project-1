import { Link } from 'react-router-dom'
import { brandLines } from '@/data/brands'
import { products } from '@/data/products'
import PageHeader from '@/components/shared/PageHeader'
import { Container, Section } from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'
import ProductCard from '@/components/products/ProductCard'
import { accentMap } from '@/lib/accent'
import Badge from '@/components/ui/Badge'

export default function Brands() {
  return (
    <div className="bg-mist text-obsidian dark:bg-obsidian dark:text-mist">
      <PageHeader
        eyebrow="Product Lines"
        crumb="Brands"
        title="Three lines. One engineering DNA."
        description="Every Obsidian machine belongs to one of three brand lines, each tuned for a different job — but built on the same drivetrains, tolerances, and service network."
      />

      {brandLines.map((brand, i) => {
        const a = accentMap[brand.accent]
        const brandProducts = products.filter((p) => p.brand === brand.id).slice(0, 3)
        return (
          <Section key={brand.id} className={`!py-16 ${i % 2 === 1 ? 'bg-graphite/[0.03] dark:bg-graphite/20' : ''}`}>
            <Container>
              <Reveal>
                <div className="flex flex-wrap items-center gap-4">
                  <Badge accent={brand.accent}>{brand.tier} Tier</Badge>
                </div>
                <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                  {brand.name} <span className={a.text}>&mdash; {brand.tagline}</span>
                </h2>
                <p className="mt-4 max-w-2xl leading-relaxed text-silver">{brand.description}</p>
              </Reveal>

              {brandProducts.length > 0 && (
                <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {brandProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}

              <div className="mt-6">
                <Link to="/products" className={`inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest ${a.text} hover:underline`}>
                  View all {brand.name} machines &rarr;
                </Link>
              </div>
            </Container>
          </Section>
        )
      })}
    </div>
  )
}
