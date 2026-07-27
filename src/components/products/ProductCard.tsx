import { Link } from 'react-router-dom'
import TiltCard from '@/components/ui/TiltCard'
import ProductVisual from '@/components/shared/ProductVisual'
import Badge from '@/components/ui/Badge'
import { useCompare } from '@/context/CompareContext'
import { useLanguage } from '@/context/LanguageContext'
import { getCategory } from '@/data/categories'
import type { Product } from '@/data/types'

export default function ProductCard({ product }: { product: Product }) {
  const { toggle, isComparing, isFull } = useCompare()
  const { t } = useLanguage()
  const category = getCategory(product.category)
  const comparing = isComparing(product.id)

  return (
    <TiltCard maxTilt={6} className="h-full rounded-[1.75rem]">
      <div className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-graphite-3 bg-graphite/60 backdrop-blur-sm transition-colors duration-300 group-hover:border-graphite-3/90">
        <div className="relative p-4 pb-0">
          {(product.isNew || product.featured) && (
            <div className="absolute left-6 top-6 z-10 flex gap-2">
              {product.isNew && <Badge accent="safety">New</Badge>}
              {product.featured && !product.isNew && <Badge accent="orange">Featured</Badge>}
            </div>
          )}
          <button
            type="button"
            onClick={() => toggle(product.id)}
            disabled={!comparing && isFull}
            title={t('cta.compare')}
            className={`absolute right-6 top-6 z-10 flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-sm transition ${
              comparing
                ? 'border-orange bg-orange text-white'
                : 'border-white/20 bg-black/30 text-white hover:border-orange hover:text-orange disabled:cursor-not-allowed disabled:opacity-40'
            }`}
          >
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
              <path d="M2 5h9M2 5l3-3M2 5l3 3M14 11H5M14 11l-3-3M14 11l-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <Link to={`/products/${product.slug}`}>
            <ProductVisual icon={product.icon} accent={product.accent} model={product.model} />
          </Link>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-silver">{category?.shortName}</p>
          <Link to={`/products/${product.slug}`} className="mt-2">
            <h3 className="font-display text-xl font-semibold leading-snug transition-colors group-hover:text-orange">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 font-mono text-xs text-silver">{product.model}</p>
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-silver">{product.tagline}</p>

          <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-graphite-3 pt-5 text-xs">
            <Spec label="Power" value={product.specs.power} />
            <Spec label="Weight" value={product.specs.weight} />
            <Spec label="Engine" value={product.specs.engineType} />
            <Spec label="Width" value={product.specs.workingWidth} />
          </div>

          <div className="mt-6 flex items-center justify-between">
            <span
              className={`inline-flex items-center gap-1.5 font-mono text-[11px] ${
                product.specs.availability === 'In Stock' ? 'text-safety' : 'text-silver'
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${product.specs.availability === 'In Stock' ? 'bg-safety' : 'bg-silver'}`} />
              {product.specs.availability}
            </span>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              to={`/products/${product.slug}`}
              className="flex-1 rounded-full bg-white/[0.06] px-4 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-orange"
            >
              {t('cta.viewDetails')}
            </Link>
            <Link
              to="/contact"
              className="flex-1 rounded-full border border-graphite-3 px-4 py-2.5 text-center text-xs font-semibold transition hover:border-orange hover:text-orange"
            >
              {t('cta.requestQuote')}
            </Link>
          </div>
        </div>
      </div>
    </TiltCard>
  )
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-wider text-silver/70">{label}</p>
      <p className="mt-0.5 truncate font-mono text-[11px] text-current" title={value}>
        {value}
      </p>
    </div>
  )
}
