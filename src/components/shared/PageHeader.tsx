import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Section'
import type { ReactNode } from 'react'

export default function PageHeader({
  eyebrow,
  title,
  description,
  crumb,
  children,
}: {
  eyebrow: string
  title: ReactNode
  description?: string
  crumb?: string
  children?: ReactNode
}) {
  return (
    <div className="relative overflow-hidden bg-obsidian pb-16 pt-36 text-white sm:pt-44">
      <div className="blueprint-grid absolute inset-0 opacity-40" />
      <div
        className="absolute -top-40 right-0 h-[420px] w-[420px] rounded-full opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, #ff5a1f 0%, transparent 70%)' }}
      />
      <div className="grain absolute inset-0" />

      <Container className="relative">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-silver">
            <Link to="/" className="transition hover:text-white">
              Home
            </Link>
            <span>/</span>
            <span className="text-orange">{crumb ?? eyebrow}</span>
          </div>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.25em] text-orange">{eyebrow}</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            {title}
          </h1>
          {description && <p className="mt-6 max-w-2xl text-base leading-relaxed text-silver sm:text-lg">{description}</p>}
          {children}
        </motion.div>
      </Container>
    </div>
  )
}
