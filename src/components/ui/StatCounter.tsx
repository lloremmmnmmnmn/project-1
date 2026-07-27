import { useEffect, useRef, useState } from 'react'
import { useInView, useMotionValue, useSpring } from 'framer-motion'

interface StatCounterProps {
  value: number
  suffix?: string
  prefix?: string
  label: string
  decimals?: number
}

export default function StatCounter({ value, suffix = '', prefix = '', label, decimals = 0 }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const motionVal = useMotionValue(0)
  const spring = useSpring(motionVal, { stiffness: 60, damping: 20 })
  const [display, setDisplay] = useState('0')

  useEffect(() => {
    if (inView) motionVal.set(value)
  }, [inView, value, motionVal])

  useEffect(() => {
    const unsub = spring.on('change', (v) => setDisplay(v.toFixed(decimals)))
    return unsub
  }, [spring, decimals])

  return (
    <div ref={ref}>
      <p className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        {prefix}
        {display}
        {suffix}
      </p>
      <p className="mt-2 text-sm uppercase tracking-wider text-silver">{label}</p>
    </div>
  )
}
