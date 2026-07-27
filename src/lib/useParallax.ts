import { useEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface ParallaxOptions {
  distance?: number
  scrub?: number | boolean
}

export function useParallax(ref: RefObject<HTMLElement | null>, { distance = 80, scrub = 0.6 }: ParallaxOptions = {}) {
  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: -distance / 2 },
        {
          y: distance / 2,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: 'top bottom',
            end: 'bottom top',
            scrub,
          },
        },
      )
    })

    return () => ctx.revert()
  }, [ref, distance, scrub])
}
