import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'

interface ScrollRevealOptions {
  y?: number
  opacity?: number
  duration?: number
  delay?: number
  start?: string
}

export function useScrollReveal<T extends HTMLElement>(
  options: ScrollRevealOptions = {}
) {
  const ref = useRef<T>(null)
  const {
    y = 40,
    opacity = 0,
    duration = 0.9,
    delay = 0,
    start = 'top 85%',
  } = options

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const animation = gsap.fromTo(
      el,
      { opacity, y },
      {
        opacity: 1,
        y: 0,
        duration,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
      }
    )

    return () => {
      animation.kill()
    }
  }, [y, opacity, duration, delay, start])

  return ref
}
