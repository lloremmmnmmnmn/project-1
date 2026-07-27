import { Link } from 'react-router-dom'
import { categories } from '@/data/categories'
import { getProductsByCategory } from '@/data/products'
import PageHeader from '@/components/shared/PageHeader'
import { Container } from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'
import MachineIcon from '@/components/shared/MachineIcon'
import { accentMap, type Accent } from '@/lib/accent'

const accentCycle: Accent[] = ['orange', 'blue', 'safety']

export default function Categories() {
  return (
    <div className="bg-mist text-obsidian dark:bg-obsidian dark:text-mist">
      <PageHeader
        eyebrow="The Catalog"
        crumb="Categories"
        title="Twelve categories. One standard of precision."
        description="Every category in the Obsidian line is engineered against the same tolerances — explore the full range below."
      />

      <Container className="py-16">
        <div className="space-y-6">
          {categories.map((cat, i) => {
            const accent = accentCycle[i % accentCycle.length]
            const count = getProductsByCategory(cat.slug).length
            const reversed = i % 2 === 1
            return (
              <Reveal key={cat.slug}>
                <Link
                  to={`/categories/${cat.slug}`}
                  className={`group grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-graphite-3 bg-graphite/[0.03] p-8 transition hover:border-orange/40 dark:bg-graphite/40 md:grid-cols-[280px_1fr] md:gap-12 md:p-10 ${
                    reversed ? 'md:[&>div:first-child]:order-2' : ''
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-graphite-2 via-graphite to-obsidian">
                    <div className="blueprint-grid absolute inset-0 text-silver" />
                    <div className="absolute inset-0 flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
                      <MachineIcon icon={cat.icon} className={`h-24 w-24 ${accentMap[accent].text}`} />
                    </div>
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-orange">{String(i + 1).padStart(2, '0')} / {String(categories.length).padStart(2, '0')}</p>
                    <h2 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">{cat.name}</h2>
                    <p className="mt-3 max-w-xl text-silver leading-relaxed">{cat.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {cat.applications.slice(0, 3).map((app) => (
                        <span key={app} className="rounded-full border border-graphite-3 px-3 py-1 text-xs text-silver">
                          {app}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-silver">
                      <span>{count} Machines</span>
                      <span className="h-1 w-1 rounded-full bg-silver" />
                      <span className="text-orange transition group-hover:translate-x-1 inline-block">Explore Category &rarr;</span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </div>
  )
}
