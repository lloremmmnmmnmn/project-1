import { Container } from '@/components/ui/Section'
import StatCounter from '@/components/ui/StatCounter'
import Reveal from '@/components/ui/Reveal'

const marqueeItems = [
  'PRECISION ENGINEERING',
  'DUST-CONTROLLED SYSTEMS',
  'JOBSITE PROVEN',
  'GLOBAL SERVICE NETWORK',
  'DIAMOND TOOLING',
  'BUILT TO SPEC',
]

export default function TrustStrip() {
  return (
    <div className="relative border-y border-graphite-3 bg-graphite/40 py-10">
      <div className="no-scrollbar overflow-hidden">
        <div className="animate-marquee flex w-max gap-12 whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center gap-12 font-mono text-xs tracking-[0.25em] text-silver/70">
              {item}
              <span className="h-1 w-1 rounded-full bg-orange" />
            </span>
          ))}
        </div>
      </div>

      <Container className="mt-12">
        <Reveal>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <StatCounter value={18} suffix="+" label="Years Engineering" />
            <StatCounter value={46} suffix="+" label="Countries Served" />
            <StatCounter value={12400} suffix="+" label="Machines Deployed" />
            <StatCounter value={99.2} decimals={1} suffix="%" label="Uptime Reliability" />
          </div>
        </Reveal>
      </Container>
    </div>
  )
}
