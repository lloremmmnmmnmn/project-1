import { motion, type Variants } from 'framer-motion'
import { lazy, Suspense } from 'react'
import Button from '@/components/ui/Button'
import { useLanguage } from '@/context/LanguageContext'

const HeroScene = lazy(() => import('./HeroScene'))

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1]

const wordVariants: Variants = {
  hidden: { y: '110%' },
  show: (i: number) => ({
    y: '0%',
    transition: { duration: 0.9, delay: 0.15 + i * 0.06, ease: EASE_OUT },
  }),
}

function AnimatedLine({ text, className = '' }: { text: string; className?: string }) {
  const words = text.split(' ')
  return (
    <span className={`flex flex-wrap ${className}`}>
      {words.map((w, i) => (
        <span key={i} className="mr-[0.28em] overflow-hidden pb-1">
          <motion.span custom={i} initial="hidden" animate="show" variants={wordVariants} className="inline-block">
            {w}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="relative flex h-[100svh] min-h-[640px] w-full items-center overflow-hidden bg-obsidian text-white">
      <div className="absolute inset-0">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </div>

      <div className="blueprint-grid absolute inset-0 opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/40 via-obsidian/70 to-obsidian" />
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/40 to-transparent" />
      <div className="grain absolute inset-0" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-silver backdrop-blur-sm"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-orange" />
          </span>
          {t('hero.eyebrow')}
        </motion.div>

        <h1 className="max-w-4xl break-words font-display text-[10.5vw] font-semibold leading-[0.98] tracking-tight sm:text-6xl md:text-7xl lg:text-[5.5rem]">
          <AnimatedLine text={t('hero.title1')} />
          <AnimatedLine text={t('hero.title2')} className="text-gradient-orange" />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 max-w-xl text-base leading-relaxed text-silver sm:text-lg"
        >
          {t('hero.subtitle')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Button to="/products" variant="primary" size="lg">
            {t('hero.cta.explore')}
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none">
              <path d="M3 8h10M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Button>
          <Button to="/contact" variant="outline" size="lg" className="border-white/25 text-white hover:border-orange">
            {t('hero.cta.contact')}
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-silver"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">{t('hero.scroll')}</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-9 w-6 items-start justify-center rounded-full border border-white/25 p-1.5"
        >
          <span className="h-1.5 w-1 rounded-full bg-orange" />
        </motion.div>
      </motion.div>
    </section>
  )
}
