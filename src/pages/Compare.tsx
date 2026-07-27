import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useCompare } from '@/context/CompareContext'
import { products } from '@/data/products'
import { getCategory } from '@/data/categories'
import PageHeader from '@/components/shared/PageHeader'
import { Container } from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import ProductVisual from '@/components/shared/ProductVisual'

const rows: { key: string; label: string; get: (p: (typeof products)[number]) => string }[] = [
  { key: 'category', label: 'Category', get: (p) => getCategory(p.category)?.name ?? '' },
  { key: 'power', label: 'Power Output', get: (p) => p.specs.power },
  { key: 'weight', label: 'Operating Weight', get: (p) => p.specs.weight },
  { key: 'engine', label: 'Engine / Drive Type', get: (p) => p.specs.engineType },
  { key: 'width', label: 'Working Width', get: (p) => p.specs.workingWidth },
  { key: 'fuel', label: 'Fuel Type', get: (p) => p.specs.fuelType },
  { key: 'availability', label: 'Availability', get: (p) => p.specs.availability },
  { key: 'warranty', label: 'Warranty', get: (p) => p.warranty },
]

function modeValue(values: string[]) {
  const counts = new Map<string, number>()
  values.forEach((v) => counts.set(v, (counts.get(v) ?? 0) + 1))
  let best = values[0]
  let bestCount = 0
  counts.forEach((count, v) => {
    if (count > bestCount) {
      best = v
      bestCount = count
    }
  })
  return bestCount === values.length ? null : best
}

export default function Compare() {
  const { ids, remove, clear } = useCompare()
  const selected = ids.map((id) => products.find((p) => p.id === id)).filter(Boolean) as typeof products

  return (
    <div className="bg-mist text-obsidian dark:bg-obsidian dark:text-mist">
      <PageHeader
        eyebrow="Side-by-Side"
        crumb="Compare"
        title="Compare machines. Decide with confidence."
        description="Add up to four machines to your comparison list from any product page, then review specifications side by side. Differences are highlighted automatically."
      />

      <Container className="py-16">
        {selected.length === 0 ? (
          <div className="flex flex-col items-center rounded-3xl border border-dashed border-graphite-3 py-24 text-center">
            <p className="font-display text-2xl font-semibold">Your comparison list is empty</p>
            <p className="mt-2 max-w-md text-sm text-silver">
              Browse the catalog and tap the compare icon on any product card to add it here.
            </p>
            <Button to="/products" className="mt-8">
              Browse Products
            </Button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <p className="text-sm text-silver">{selected.length} of 4 machines selected</p>
              <button type="button" onClick={clear} className="font-mono text-xs uppercase tracking-widest text-orange hover:underline">
                Clear all
              </button>
            </div>

            <div className="mt-8 overflow-x-auto">
              <div className="min-w-[720px]">
                <div
                  className="grid gap-4"
                  style={{ gridTemplateColumns: `200px repeat(${selected.length}, minmax(200px, 1fr))` }}
                >
                  <div />
                  <AnimatePresence>
                    {selected.map((p) => (
                      <motion.div
                        key={p.id}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        className="relative rounded-2xl border border-graphite-3 p-4"
                      >
                        <button
                          type="button"
                          onClick={() => remove(p.id)}
                          className="absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-graphite-3 text-xs transition hover:border-orange hover:text-orange"
                          aria-label="Remove"
                        >
                          ✕
                        </button>
                        <ProductVisual icon={p.icon} accent={p.accent} size="sm" />
                        <Link to={`/products/${p.slug}`} className="mt-3 block font-display text-sm font-semibold hover:text-orange">
                          {p.name}
                        </Link>
                        <p className="font-mono text-xs text-silver">{p.model}</p>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                <div className="mt-4 divide-y divide-graphite-3 rounded-2xl border border-graphite-3">
                  {rows.map((row) => {
                    const values = selected.map(row.get)
                    const diffValue = modeValue(values)
                    return (
                      <div
                        key={row.key}
                        className="grid gap-4 px-2 py-4"
                        style={{ gridTemplateColumns: `200px repeat(${selected.length}, minmax(200px, 1fr))` }}
                      >
                        <div className="px-2 text-sm font-medium text-silver">{row.label}</div>
                        {values.map((v, i) => (
                          <div
                            key={i}
                            className={`rounded-lg px-3 py-1.5 font-mono text-sm ${
                              diffValue !== null && v !== diffValue ? 'bg-orange/10 text-orange' : ''
                            }`}
                          >
                            {v}
                          </div>
                        ))}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="mt-10 flex justify-center">
              <Button to="/products" variant="outline">
                Add More Machines
              </Button>
            </div>
          </>
        )}
      </Container>
    </div>
  )
}
