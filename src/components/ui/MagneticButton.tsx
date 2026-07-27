import { useRef, type MouseEvent, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { Link } from 'react-router-dom'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  to?: string
  href?: string
  onClick?: () => void
  strength?: number
  type?: 'button' | 'submit'
}

export default function MagneticButton({
  children,
  className = '',
  to,
  href,
  onClick,
  strength = 0.35,
  type = 'button',
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 250, damping: 18 })
  const springY = useSpring(y, { stiffness: 250, damping: 18 })

  function handleMove(e: MouseEvent<HTMLElement>) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    x.set((e.clientX - rect.left - rect.width / 2) * strength)
    y.set((e.clientY - rect.top - rect.height / 2) * strength)
  }

  function handleLeave() {
    x.set(0)
    y.set(0)
  }

  const inner = (
    <motion.span
      style={{ x: springX, y: springY }}
      className="pointer-events-none inline-flex items-center justify-center gap-2"
    >
      {children}
    </motion.span>
  )

  const sharedProps = {
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    className,
  }

  if (to) {
    return (
      <Link ref={ref as never} to={to} {...sharedProps}>
        {inner}
      </Link>
    )
  }
  if (href) {
    return (
      <a ref={ref as never} href={href} {...sharedProps}>
        {inner}
      </a>
    )
  }
  return (
    <button ref={ref as never} type={type} onClick={onClick} {...sharedProps}>
      {inner}
    </button>
  )
}
