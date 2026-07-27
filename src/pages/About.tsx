import PageHeader from '@/components/shared/PageHeader'
import { Container, Section, SectionHeading } from '@/components/ui/Section'
import Reveal, { RevealGroup, RevealItem } from '@/components/ui/Reveal'
import StatCounter from '@/components/ui/StatCounter'
import MapPlaceholder from '@/components/shared/MapPlaceholder'
import { timeline, certifications, partners } from '@/data/about'

export default function About() {
  return (
    <div className="bg-mist text-obsidian dark:bg-obsidian dark:text-mist">
      <PageHeader
        eyebrow="Our Story"
        crumb="About"
        title="Engineering trust since 2008"
        description="Obsidian was founded on a simple premise: jobsite equipment should be engineered with the same rigor as the structures it helps build."
      />

      <Section className="!py-16">
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-2">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-widest text-orange">Mission</p>
              <h2 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">
                Give every crew the precision of a factory floor, on the jobsite.
              </h2>
              <p className="mt-5 leading-relaxed text-silver">
                We design and manufacture concrete and construction equipment engineered to aerospace-grade
                tolerances, so contractors can deliver flatter floors, cleaner cuts, and more predictable results —
                shift after shift, machine after machine.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="font-mono text-xs uppercase tracking-widest text-orange">Vision</p>
              <h2 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">
                A jobsite where the machine is never the constraint.
              </h2>
              <p className="mt-5 leading-relaxed text-silver">
                We believe the next decade of construction will be won on efficiency and precision, not just
                horsepower. Every product roadmap decision we make is measured against that future.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section className="!py-16 bg-obsidian text-white">
        <Container>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <StatCounter value={18} suffix="+" label="Years in Business" />
            <StatCounter value={46} suffix="+" label="Countries Served" />
            <StatCounter value={220} suffix="+" label="Engineering Team" />
            <StatCounter value={12400} suffix="+" label="Machines Deployed" />
          </div>
        </Container>
      </Section>

      <Section className="!py-16">
        <Container>
          <SectionHeading eyebrow="Milestones" title="Two decades of engineering iteration" />
          <div className="relative mt-16">
            <div className="absolute left-[7px] top-0 h-full w-px bg-graphite-3 sm:left-1/2" />
            <div className="space-y-12">
              {timeline.map((item, i) => (
                <Reveal key={item.year}>
                  <div className={`relative flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-10 ${i % 2 === 1 ? 'sm:flex-row-reverse sm:text-right' : ''}`}>
                    <div className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-orange bg-mist dark:bg-obsidian sm:left-1/2 sm:-translate-x-1/2" />
                    <div className="pl-8 sm:w-1/2 sm:pl-0 sm:pr-10" data-side={i % 2 === 1 ? 'right' : 'left'}>
                      {i % 2 === 0 && (
                        <>
                          <p className="font-mono text-sm text-orange">{item.year}</p>
                          <h3 className="mt-1 font-display text-lg font-semibold">{item.title}</h3>
                          <p className="mt-2 max-w-md text-sm leading-relaxed text-silver">{item.desc}</p>
                        </>
                      )}
                    </div>
                    <div className="pl-8 sm:w-1/2 sm:pl-10">
                      {i % 2 === 1 && (
                        <>
                          <p className="font-mono text-sm text-orange">{item.year}</p>
                          <h3 className="mt-1 font-display text-lg font-semibold">{item.title}</h3>
                          <p className="mt-2 max-w-md text-sm leading-relaxed text-silver sm:ml-auto">{item.desc}</p>
                        </>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="!py-16 bg-graphite/[0.03] dark:bg-graphite/20">
        <Container>
          <SectionHeading eyebrow="Assurance" title="Certifications & standards" />
          <RevealGroup className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4" stagger={0.06}>
            {certifications.map((c) => (
              <RevealItem key={c.name} className="flex flex-col items-center rounded-2xl border border-graphite-3 p-6 text-center">
                <svg viewBox="0 0 40 40" className="h-10 w-10 text-orange" fill="none" stroke="currentColor" strokeWidth="1.3">
                  <path d="M20 3 35 10v13c0 9-6.5 14.5-15 17-8.5-2.5-15-8-15-17V10z" strokeLinejoin="round" />
                  <path d="M14 20l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <p className="mt-3 font-display text-sm font-semibold">{c.name}</p>
                <p className="mt-1 text-xs text-silver">{c.desc}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <Section className="!py-16">
        <Container>
          <SectionHeading eyebrow="Network" title="Distribution & rental partners" />
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {partners.map((p) => (
              <div
                key={p}
                className="flex items-center justify-center rounded-2xl border border-graphite-3 px-4 py-8 text-center font-display text-sm font-medium text-silver"
              >
                {p}
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="!py-16 bg-graphite/[0.03] dark:bg-graphite/20">
        <Container>
          <SectionHeading eyebrow="Reach" title="Where to find us" />
          <div className="mt-10">
            <Reveal>
              <MapPlaceholder />
            </Reveal>
          </div>
        </Container>
      </Section>
    </div>
  )
}
