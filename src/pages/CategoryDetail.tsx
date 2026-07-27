import { useRef } from 'react'
import { useParams, Navigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { categories, getCategory } from '@/data/categories'
import { getProductsByCategory } from '@/data/products'
import { Container, Section } from '@/components/ui/Section'
import Reveal, { RevealGroup, RevealItem } from '@/components/ui/Reveal'
import MachineIcon from '@/components/shared/MachineIcon'
import ProductCard from '@/components/products/ProductCard'
import Button from '@/components/ui/Button'
import { useParallax } from '@/lib/useParallax'

export default function CategoryDetail() {
  const { slug } = useParams()
  const category = slug ? getCategory(slug) : undefined
  const watermarkRef = useRef<HTMLDivElement>(null)
  useParallax(watermarkRef, { distance: 70 })

  if (!category) return <Navigate to="/categories" replace />

  const categoryProducts = getProductsByCategory(category.slug)
  const related = categories.filter((c) => c.slug !== category.slug).slice(0, 3)

  return (
    <div className="bg-mist text-obsidian dark:bg-obsidian dark:text-mist">
      <div className="relative flex h-[70vh] min-h-[520px] items-end overflow-hidden bg-obsidian text-white">
        <div className="blueprint-grid absolute inset-0 opacity-40" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="absolute right-[-10%] top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full border border-white/[0.05]"
        />
        <div
          className="absolute right-0 top-1/3 h-[420px] w-[420px] rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, #ff5a1f 0%, transparent 70%)' }}
        />
        <div ref={watermarkRef} className="absolute inset-0 flex items-center justify-center opacity-[0.06]">
          <MachineIcon icon={category.icon} className="h-[70vh] w-[70vh]" />
        </div>
        <div className="grain absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" />

        <Container className="relative pb-16 pt-40">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-silver">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link to="/categories" className="hover:text-white">Categories</Link>
            <span>/</span>
            <span className="text-orange">{category.shortName}</span>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl"
          >
            {category.name}
          </motion.h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-silver">{category.longDescription}</p>
        </Container>
      </div>

      <Section className="!py-16">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            <Reveal className="lg:col-span-2">
              <h2 className="font-display text-2xl font-semibold sm:text-3xl">Technical Overview</h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-silver">{category.description}</p>
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="rounded-2xl border border-graphite-3 p-5">
                  <p className="font-display text-2xl font-semibold">{categoryProducts.length}</p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-silver">Models Available</p>
                </div>
                <div className="rounded-2xl border border-graphite-3 p-5">
                  <p className="font-display text-2xl font-semibold">3</p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-silver">Brand Lines</p>
                </div>
                <div className="rounded-2xl border border-graphite-3 p-5">
                  <p className="font-display text-2xl font-semibold">2Y+</p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-silver">Standard Warranty</p>
                </div>
                <div className="rounded-2xl border border-graphite-3 p-5">
                  <p className="font-display text-2xl font-semibold">46</p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-silver">Countries Served</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h3 className="font-display text-lg font-semibold">Applications</h3>
              <ul className="mt-5 space-y-3">
                {category.applications.map((app) => (
                  <li key={app} className="flex items-center gap-3 rounded-xl border border-graphite-3 px-4 py-3 text-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                    {app}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </Section>

      {categoryProducts.length > 0 && (
        <Section className="!py-16 bg-graphite/[0.03] dark:bg-graphite/20">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-2xl font-semibold sm:text-3xl">Popular in {category.shortName}</h2>
              <Button to="/products" variant="outline">
                View All Products
              </Button>
            </div>
            <RevealGroup className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
              {categoryProducts.map((p) => (
                <RevealItem key={p.id}>
                  <ProductCard product={p} />
                </RevealItem>
              ))}
            </RevealGroup>
          </Container>
        </Section>
      )}

      <Section className="!py-16">
        <Container>
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">Related Equipment</h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {related.map((c) => (
              <Link
                key={c.slug}
                to={`/categories/${c.slug}`}
                className="group flex items-center gap-4 rounded-2xl border border-graphite-3 p-5 transition hover:border-orange"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-obsidian text-orange dark:bg-white/5">
                  <MachineIcon icon={c.icon} className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold group-hover:text-orange">{c.shortName}</p>
                  <p className="text-xs text-silver">{c.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </div>
  )
}
