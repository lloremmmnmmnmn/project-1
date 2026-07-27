import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useCallback, type ReactNode } from 'react'

export interface LightboxItem {
  content: ReactNode
  title: string
  caption?: string
}

interface LightboxProps {
  items: LightboxItem[]
  index: number | null
  onClose: () => void
  onNavigate: (index: number) => void
}

export default function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const isOpen = index !== null

  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen || index === null) return
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNavigate((index + 1) % items.length)
      if (e.key === 'ArrowLeft') onNavigate((index - 1 + items.length) % items.length)
    },
    [isOpen, index, items.length, onClose, onNavigate],
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [handleKey])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && index !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian/95 backdrop-blur-md"
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-orange hover:text-orange"
            aria-label="Close"
          >
            ✕
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onNavigate((index - 1 + items.length) % items.length)
            }}
            className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-orange hover:text-orange sm:left-8"
            aria-label="Previous"
          >
            ←
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onNavigate((index + 1) % items.length)
            }}
            className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-orange hover:text-orange sm:right-8"
            aria-label="Next"
          >
            →
          </button>

          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="mx-6 flex w-full max-w-3xl flex-col items-center"
          >
            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl">{items[index].content}</div>
            <div className="mt-6 text-center text-white">
              <p className="font-display text-xl font-medium">{items[index].title}</p>
              {items[index].caption && <p className="mt-1 text-sm text-silver">{items[index].caption}</p>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
