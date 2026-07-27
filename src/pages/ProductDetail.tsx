import { useParams, Link, Navigate } from 'react-router-dom'
import { getProduct, getRelated, products } from '@/data/products'
import { getCategory } from '@/data/categories'
import { getBrand } from '@/data/brands'
import { Container, Section } from '@/components/ui/Section'
import Reveal, { RevealGroup, RevealItem } from '@/components/ui/Reveal'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import ProductGallery from '@/components/products/ProductGallery'
import ProductCard from '@/components/products/ProductCard'
import ProductVisual from '@/components/shared/ProductVisual'
import { useCompare } from '@/context/CompareContext'
import { accentMap } from '@/lib/accent'

const specLabels: { key: keyof (typeof products)[number]['specs']; label: string }[] = [
  { key: 'power', label: 'Power Output' },
  { key: 'weight', label: 'Operating Weight' },
  { key: 'engineType', label: 'Engine / Drive Type' },
  { key: 'workingWidth', label: 'Working Width' },
  { key: 'fuelType', label: 'Fuel Type' },
  { key: 'availability', label: 'Availability' },
]

export default function ProductDetail() {
  const { slug } = useParams()
  const product = slug ? getProduct(slug) : undefined
  const { toggle, isComparing } = useCompare()

  if (!product) return <Navigate to="/products" replace />

  const category = getCategory(product.category)
  const brand = getBrand(product.brand)
  const related = getRelated(product)
  const a = accentMap[product.accent]

  const accessoryLinks = product.accessories.map((name) => {
    const linked = products.find((p) => name.includes(p.model) || name.toLowerCase().includes(p.name.toLowerCase()))
    return { name, linked }
  })

  return (
    <div className="bg-mist text-obsidian dark:bg-obsidian dark:text-mist">
      <div className="border-b border-graphite-3 bg-obsidian pb-4 pt-32 text-white">
        <Container>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-widest text-silver">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-white">Products</Link>
            <span>/</span>
            <Link to={`/categories/${category?.slug}`} className="hover:text-white">{category?.shortName}</Link>
            <span>/</span>
            <span className="text-orange">{product.name}</span>
          </div>
        </Container>
      </div>

      <div className="bg-obsidian pb-20 pt-10 text-white">
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-2">
            <Reveal>
              <ProductGallery icon={product.icon} accent={product.accent} model={product.model} />
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex flex-wrap items-center gap-2">
                {product.isNew && <Badge accent="safety">New Release</Badge>}
                {product.featured && <Badge accent="orange">Flagship</Badge>}
                {brand && <Badge accent={product.accent}>{brand.name} Line</Badge>}
              </div>
              <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{product.name}</h1>
              <p className="mt-2 font-mono text-sm text-silver">Model {product.model} &middot; {category?.name}</p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-silver">{product.description}</p>

              <div className="mt-8 grid grid-cols-2 gap-4 border-y border-graphite-3 py-6 sm:grid-cols-3">
                {specLabels.slice(0, 6).map(({ key, label }) => (
                  <div key={key}>
                    <p className="text-[11px] uppercase tracking-wider text-silver/70">{label}</p>
                    <p className="mt-1 font-mono text-sm">{product.specs[key]}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button to="/contact" size="lg">
                  Contact an Engineer
                </Button>
                <Button to="/contact" variant="outline" size="lg" className="border-white/25 text-white hover:border-orange">
                  Request Quotation
                </Button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-4 text-sm font-semibold text-white transition hover:border-orange hover:text-orange"
                >
                  <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none">
                    <path d="M4 2h5l3 3v9H4zM9 2v3h3M6 9h4M6 11.5h4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Download PDF
                </button>
              </div>

              <button
                type="button"
                onClick={() => toggle(product.id)}
                className={`mt-4 inline-flex items-center gap-2 text-sm transition ${
                  isComparing(product.id) ? 'text-orange' : 'text-silver hover:text-white'
                }`}
              >
                <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none">
                  <path d="M2 5h9M2 5l3-3M2 5l3 3M14 11H5M14 11l-3-3M14 11l-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {isComparing(product.id) ? 'Added to compare' : 'Add to comparison'}
              </button>

              <p className="mt-8 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-silver">
                <svg viewBox="0 0 16 16" className="h-4 w-4 text-safety" fill="none">
                  <path d="M8 1.5 14 4v4c0 4-2.5 6.5-6 8.5-3.5-2-6-4.5-6-8.5V4z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
                </svg>
                {product.warranty}
              </p>
            </Reveal>
          </div>
        </Container>
      </div>

      <Section className="!py-16">
        <Container>
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">Full Specifications</h2>
          <div className="mt-8 overflow-hidden rounded-2xl border border-graphite-3">
            {specLabels.map(({ key, label }, i) => (
              <div
                key={key}
                className={`flex items-center justify-between px-6 py-4 text-sm ${i % 2 === 0 ? 'bg-graphite/[0.03] dark:bg-graphite/40' : ''}`}
              >
                <span className="text-silver">{label}</span>
                <span className="font-mono font-medium">{product.specs[key]}</span>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="!py-16 bg-graphite/[0.03] dark:bg-graphite/20">
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-semibold sm:text-3xl">Applications</h2>
              <RevealGroup className="mt-6 grid grid-cols-2 gap-3">
                {product.applications.map((app) => (
                  <RevealItem key={app} className={`rounded-xl border ${a.border} ${a.bg} p-4 text-sm font-medium`}>
                    {app}
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold sm:text-3xl">Advantages</h2>
              <ul className="mt-6 space-y-4">
                {product.advantages.map((adv) => (
                  <li key={adv} className="flex gap-3 text-sm leading-relaxed">
                    <svg viewBox="0 0 20 20" className={`mt-0.5 h-5 w-5 shrink-0 ${a.text}`} fill="none">
                      <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.3" />
                      <path d="M6 10.5 8.5 13l5.5-6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="text-silver">{adv}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="!py-16">
        <Container>
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">Compatible Accessories</h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {accessoryLinks.map(({ name, linked }) =>
              linked ? (
                <Link
                  key={name}
                  to={`/products/${linked.slug}`}
                  className="group flex items-center gap-4 rounded-2xl border border-graphite-3 p-4 transition hover:border-orange"
                >
                  <div className="h-16 w-16 shrink-0">
                    <ProductVisual icon={linked.icon} accent={linked.accent} size="sm" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold group-hover:text-orange">{linked.name}</p>
                    <p className="font-mono text-xs text-silver">{linked.model}</p>
                  </div>
                </Link>
              ) : (
                <div key={name} className="flex items-center gap-3 rounded-2xl border border-graphite-3 p-4">
                  <span className={`h-2 w-2 shrink-0 rounded-full ${a.solidBg}`} />
                  <p className="text-sm font-medium">{name}</p>
                </div>
              ),
            )}
          </div>
        </Container>
      </Section>

      <Section className="!py-16 bg-graphite/[0.03] dark:bg-graphite/20">
        <Container>
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">Product Videos</h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {['Overview & Setup', 'Operation Walkthrough', 'Maintenance Guide'].map((title) => (
              <div key={title} className="group relative aspect-video overflow-hidden rounded-2xl border border-graphite-3 bg-gradient-to-br from-graphite-2 to-obsidian">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition group-hover:bg-orange">
                    <svg viewBox="0 0 16 16" className="ml-0.5 h-5 w-5" fill="currentColor">
                      <path d="M4 2.5v11l10-5.5z" />
                    </svg>
                  </div>
                </div>
                <p className="absolute bottom-4 left-4 font-mono text-xs uppercase tracking-wider text-white/80">{title}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {related.length > 0 && (
        <Section className="!py-16">
          <Container>
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">Related Products</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((rp) => (
                <ProductCard key={rp.id} product={rp} />
              ))}
            </div>
          </Container>
        </Section>
      )}
    </div>
  )
}
