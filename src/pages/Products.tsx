import { useMemo, useState } from 'react'
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion'
import PageHeader from '@/components/shared/PageHeader'
import { Container } from '@/components/ui/Section'
import ProductCard from '@/components/products/ProductCard'
import { products } from '@/data/products'
import { categories } from '@/data/categories'
import { brandLines } from '@/data/brands'
import { getPowerClass, getWeightClass, powerClasses, weightClasses } from '@/lib/filters'
import type { Availability, FuelType } from '@/data/types'

type SortKey = 'featured' | 'newest' | 'popular' | 'name'

const fuelTypes: FuelType[] = ['Electric', 'Gasoline', 'Diesel', 'Pneumatic', 'Manual']
const availabilities: Availability[] = ['In Stock', 'Made to Order', 'Limited']

function FilterGroup({
  title,
  options,
  selected,
  onToggle,
}: {
  title: string
  options: { value: string; label: string; count: number }[]
  selected: string[]
  onToggle: (value: string) => void
}) {
  return (
    <div className="border-b border-graphite-3 py-6">
      <h3 className="font-display text-sm font-semibold uppercase tracking-wide">{title}</h3>
      <div className="mt-4 space-y-2.5">
        {options.map((opt) => (
          <label key={opt.value} className="flex cursor-pointer items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2.5">
              <span
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                  selected.includes(opt.value) ? 'border-orange bg-orange' : 'border-graphite-3'
                }`}
              >
                {selected.includes(opt.value) && (
                  <svg viewBox="0 0 10 10" className="h-2.5 w-2.5" fill="none">
                    <path d="M1.5 5 4 7.5 8.5 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              <input type="checkbox" className="sr-only" checked={selected.includes(opt.value)} onChange={() => onToggle(opt.value)} />
              <span className="text-silver group-hover:text-current">{opt.label}</span>
            </span>
            <span className="font-mono text-xs text-silver/60">{opt.count}</span>
          </label>
        ))}
      </div>
    </div>
  )
}

function toggleValue(list: string[], value: string) {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value]
}

export default function Products() {
  const [search, setSearch] = useState('')
  const [cats, setCats] = useState<string[]>([])
  const [brands, setBrands] = useState<string[]>([])
  const [fuels, setFuels] = useState<string[]>([])
  const [powers, setPowers] = useState<string[]>([])
  const [weights, setWeights] = useState<string[]>([])
  const [avail, setAvail] = useState<string[]>([])
  const [sort, setSort] = useState<SortKey>('featured')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    let list = products.filter((p) => {
      if (q && !`${p.name} ${p.model} ${p.tagline} ${p.category}`.toLowerCase().includes(q)) return false
      if (cats.length && !cats.includes(p.category)) return false
      if (brands.length && !brands.includes(p.brand)) return false
      if (fuels.length && !fuels.includes(p.specs.fuelType)) return false
      if (powers.length && !powers.includes(getPowerClass(p))) return false
      if (weights.length && !weights.includes(getWeightClass(p))) return false
      if (avail.length && !avail.includes(p.specs.availability)) return false
      return true
    })

    list = [...list].sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name)
      if (sort === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)
      if (sort === 'popular') return (b.popular ? 1 : 0) - (a.popular ? 1 : 0)
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0)
    })

    return list
  }, [search, cats, brands, fuels, powers, weights, avail, sort])

  const countBy = (fn: (p: (typeof products)[number]) => boolean) => products.filter(fn).length

  const clearAll = () => {
    setSearch('')
    setCats([])
    setBrands([])
    setFuels([])
    setPowers([])
    setWeights([])
    setAvail([])
  }

  const activeCount = cats.length + brands.length + fuels.length + powers.length + weights.length + avail.length

  return (
    <div className="bg-mist text-obsidian dark:bg-obsidian dark:text-mist">
      <PageHeader
        eyebrow="Full Catalog"
        crumb="Products"
        title="Every machine. One engineering standard."
        description={`Browse ${products.length} precision-engineered machines across twelve categories. Filter instantly by category, brand line, power, weight, fuel type, and availability.`}
      >
        <div className="relative mt-8 max-w-xl">
          <svg viewBox="0 0 20 20" className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-silver" fill="none">
            <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.5" />
            <path d="M17 17l-3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, model, or category..."
            className="w-full rounded-full border border-white/15 bg-white/5 py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-silver/50 backdrop-blur-sm focus:border-orange focus:outline-none"
          />
        </div>
      </PageHeader>

      <Container className="py-16">
        <div className="flex items-center justify-between gap-4 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            className="flex items-center gap-2 rounded-full border border-graphite-3 px-4 py-2.5 text-sm font-medium"
          >
            Filters {activeCount > 0 && <span className="rounded-full bg-orange px-1.5 py-0.5 text-xs text-white">{activeCount}</span>}
          </button>
          <SortSelect sort={sort} setSort={setSort} />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-10 lg:mt-0 lg:grid-cols-[260px_1fr]">
          <aside className={`${mobileFiltersOpen ? 'block' : 'hidden'} lg:block`}>
                <div className="sticky top-28">
                  <div className="hidden items-center justify-between lg:flex">
                    <h2 className="font-display text-lg font-semibold">Filters</h2>
                    {activeCount > 0 && (
                      <button type="button" onClick={clearAll} className="font-mono text-xs text-orange hover:underline">
                        Clear all
                      </button>
                    )}
                  </div>
                  <FilterGroup
                    title="Category"
                    selected={cats}
                    onToggle={(v) => setCats((p) => toggleValue(p, v))}
                    options={categories.map((c) => ({ value: c.slug, label: c.shortName, count: countBy((p) => p.category === c.slug) }))}
                  />
                  <FilterGroup
                    title="Brand Line"
                    selected={brands}
                    onToggle={(v) => setBrands((p) => toggleValue(p, v))}
                    options={brandLines.map((b) => ({ value: b.id, label: b.name, count: countBy((p) => p.brand === b.id) }))}
                  />
                  <FilterGroup
                    title="Power Class"
                    selected={powers}
                    onToggle={(v) => setPowers((p) => toggleValue(p, v))}
                    options={powerClasses.map((c) => ({ value: c, label: c, count: countBy((p) => getPowerClass(p) === c) }))}
                  />
                  <FilterGroup
                    title="Weight Class"
                    selected={weights}
                    onToggle={(v) => setWeights((p) => toggleValue(p, v))}
                    options={weightClasses.map((c) => ({ value: c, label: c, count: countBy((p) => getWeightClass(p) === c) }))}
                  />
                  <FilterGroup
                    title="Fuel Type"
                    selected={fuels}
                    onToggle={(v) => setFuels((p) => toggleValue(p, v))}
                    options={fuelTypes.map((f) => ({ value: f, label: f, count: countBy((p) => p.specs.fuelType === f) }))}
                  />
                  <FilterGroup
                    title="Availability"
                    selected={avail}
                    onToggle={(v) => setAvail((p) => toggleValue(p, v))}
                    options={availabilities.map((av) => ({ value: av, label: av, count: countBy((p) => p.specs.availability === av) }))}
                  />
                </div>
          </aside>

          <div>
            <div className="hidden items-center justify-between lg:flex">
              <p className="text-sm text-silver">
                Showing <span className="font-semibold text-current">{filtered.length}</span> of {products.length} machines
              </p>
              <SortSelect sort={sort} setSort={setSort} />
            </div>

            <LayoutGroup>
              <motion.div layout className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {filtered.map((product) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ProductCard product={product} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </LayoutGroup>

            {filtered.length === 0 && (
              <div className="mt-16 flex flex-col items-center justify-center rounded-3xl border border-dashed border-graphite-3 py-24 text-center">
                <p className="font-display text-xl font-semibold">No machines match your filters</p>
                <p className="mt-2 text-sm text-silver">Try clearing a filter or searching a different term.</p>
                <button type="button" onClick={clearAll} className="mt-6 rounded-full bg-orange px-6 py-2.5 text-sm font-semibold text-white">
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  )
}

function SortSelect({ sort, setSort }: { sort: SortKey; setSort: (s: SortKey) => void }) {
  return (
    <select
      value={sort}
      onChange={(e) => setSort(e.target.value as SortKey)}
      className="rounded-full border border-graphite-3 bg-transparent px-4 py-2.5 text-sm focus:border-orange focus:outline-none"
    >
      <option value="featured">Featured</option>
      <option value="newest">Newest</option>
      <option value="popular">Popular</option>
      <option value="name">Name A–Z</option>
    </select>
  )
}
