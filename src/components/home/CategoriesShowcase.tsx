import { Link } from 'react-router-dom'
import { categories } from '@/data/categories'
import { Container, Section, SectionHeading } from '@/components/ui/Section'
import { RevealGroup, RevealItem } from '@/components/ui/Reveal'
import MachineIcon from '@/components/shared/MachineIcon'
import Button from '@/components/ui/Button'

export default function CategoriesShowcase() {
  return (
    <Section className="bg-mist text-obsidian dark:bg-obsidian dark:text-mist">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Full Catalog"
            title={
              <>
                Twelve categories.
                <br />
                One engineering standard.
              </>
            }
            description="From surface preparation to heavy demolition, every category shares the same tolerances, the same drivetrains, the same commitment to the jobsite."
          />
          <Button to="/categories" variant="outline">
            View All Categories
          </Button>
        </div>

        <RevealGroup className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
          {categories.map((cat) => (
            <RevealItem key={cat.slug}>
              <Link
                to={`/categories/${cat.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-graphite-3 bg-graphite/[0.03] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-orange/50 hover:shadow-2xl dark:bg-graphite/40"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-obsidian text-orange transition-transform duration-300 group-hover:scale-105 dark:bg-white/5">
                    <MachineIcon icon={cat.icon} className="h-7 w-7" />
                  </div>
                  <svg
                    viewBox="0 0 16 16"
                    className="h-5 w-5 -translate-x-1 translate-y-1 text-silver opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-orange group-hover:opacity-100"
                    fill="none"
                  >
                    <path d="M3 13 13 3M6 3h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="mt-6 font-display text-lg font-semibold">{cat.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-silver">{cat.description}</p>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  )
}
