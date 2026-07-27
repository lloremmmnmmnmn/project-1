import { Container, Section, SectionHeading } from '@/components/ui/Section'
import { RevealGroup, RevealItem } from '@/components/ui/Reveal'

const pillars = [
  {
    title: 'Precision Tolerances',
    desc: 'Every planetary head, drivetrain, and chassis is machined to tolerances borrowed from aerospace manufacturing, not construction convention.',
    icon: (
      <path d="M24 6v6M24 36v6M6 24h6M36 24h6M24 16a8 8 0 100 16 8 8 0 000-16z" />
    ),
  },
  {
    title: 'Built to Outlast',
    desc: 'Sealed bearings, hardened gearing, and corrosion-resistant chassis are stress-tested well beyond rated duty cycles before a machine ships.',
    icon: <path d="M24 5 42 15v18L24 43 6 33V15z M24 24v19 M6 15l18 9 18-9" />,
  },
  {
    title: 'Global Support',
    desc: 'Certified service partners and next-day parts logistics across 46 countries keep your fleet cutting, grinding, and compacting — not waiting.',
    icon: <path d="M24 6a18 18 0 100 36 18 18 0 000-36zM6 24h36M24 6c5 5 7.5 11 7.5 18S29 37 24 42c-5-5-7.5-11-7.5-18S19 11 24 6z" />,
  },
  {
    title: 'Engineered Efficiency',
    desc: 'Brushless drivetrains and closed-loop hydraulics cut energy use and emissions without giving up an ounce of working torque.',
    icon: <path d="M26 4 10 28h12l-4 16 18-26H24z" />,
  },
]

export default function EngineeringPillars() {
  return (
    <Section className="bg-mist text-obsidian dark:bg-obsidian dark:text-mist">
      <Container>
        <SectionHeading
          eyebrow="Why Obsidian"
          align="center"
          title="Engineering that earns trust before the first cut"
          description="The quality of a jobsite result starts long before the machine arrives — it starts on the drawing board."
          className="mx-auto"
        />

        <RevealGroup className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-graphite-3 bg-graphite-3 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
          {pillars.map((p) => (
            <RevealItem key={p.title} className="group relative bg-mist p-8 transition-colors duration-300 hover:bg-white dark:bg-obsidian dark:hover:bg-graphite">
              <svg viewBox="0 0 48 48" className="h-10 w-10 text-orange" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                {p.icon}
              </svg>
              <h3 className="mt-6 font-display text-lg font-semibold">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-silver">{p.desc}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  )
}
