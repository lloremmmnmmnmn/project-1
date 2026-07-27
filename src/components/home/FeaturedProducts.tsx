import { products } from '@/data/products'
import { Container, Section, SectionHeading } from '@/components/ui/Section'
import { RevealGroup, RevealItem } from '@/components/ui/Reveal'
import ProductCard from '@/components/products/ProductCard'
import Button from '@/components/ui/Button'

export default function FeaturedProducts() {
  const featured = products.filter((p) => p.featured).slice(0, 6)

  return (
    <Section className="bg-obsidian text-white">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Flagship Machines"
            title="Engineered for the toughest jobsites"
            description="A selection of our most requested platforms — each one built to the same standard, from prototype to production."
          />
          <Button to="/products" variant="outline" className="border-white/25 text-white hover:border-orange">
            Browse Full Catalog
          </Button>
        </div>

        <RevealGroup className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {featured.map((product) => (
            <RevealItem key={product.id}>
              <ProductCard product={product} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  )
}
