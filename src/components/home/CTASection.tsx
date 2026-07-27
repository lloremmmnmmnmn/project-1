import { useRef } from 'react'
import { Container } from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'
import Button from '@/components/ui/Button'
import { useParallax } from '@/lib/useParallax'

export default function CTASection() {
  const glowRef = useRef<HTMLDivElement>(null)
  useParallax(glowRef, { distance: 120 })

  return (
    <section className="relative overflow-hidden bg-mist py-24 text-obsidian dark:bg-obsidian dark:text-white sm:py-32">
      <div
        ref={glowRef}
        className="absolute left-1/2 top-1/2 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, #ff5a1f 0%, transparent 70%)' }}
      />
      <div className="blueprint-grid absolute inset-0 opacity-30" />

      <Container className="relative text-center">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-orange">Let&apos;s build something durable</p>
          <h2 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            Ready to equip your next project?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-silver sm:text-lg">
            Talk to our engineering team about machine selection, fleet configuration, or a custom quotation for your
            jobsite.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button to="/contact" size="lg">
              Contact Us
            </Button>
            <Button to="/products" variant="outline" size="lg">
              Explore Products
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
