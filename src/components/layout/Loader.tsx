import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function Loader() {
  const [visible, setVisible] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => (p >= 100 ? 100 : p + Math.random() * 22))
    }, 90)
    const timeout = setTimeout(() => setVisible(false), 900)
    return () => {
      clearInterval(interval)
      clearTimeout(timeout)
    }
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-obsidian"
        >
          <motion.svg
            viewBox="0 0 32 32"
            className="h-10 w-10 text-orange"
            fill="none"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <path d="M16 1.5 30 11l-5 19.5H7L2 11 16 1.5z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          </motion.svg>
          <div className="mt-6 h-px w-40 overflow-hidden bg-graphite-3">
            <motion.div className="h-full bg-orange" style={{ width: `${Math.min(progress, 100)}%` }} />
          </div>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.3em] text-silver">
            {Math.min(Math.round(progress), 100)}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
