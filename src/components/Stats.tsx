import { useEffect, useRef, useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

interface Stat {
  value: number | null
  suffix: string
  prefix?: string
  label: string
  subLabel: string
  accent: string
}

const STATS: Stat[] = [
  { value: 9, suffix: '', label: 'tattoos', subLabel: 'and counting', accent: 'var(--color-accent)' },
  { value: 1, suffix: '', label: 'very needy cat', subLabel: 'Sumo, British Shorthair', accent: 'var(--color-warm)' },
  { value: null, suffix: '', prefix: '∞', label: 'espressos consumed', subLabel: 'since 2018', accent: 'var(--color-accent)' },
  { value: 0, suffix: '', label: 'breakfasts eaten', subLabel: 'coffee counts though', accent: 'var(--color-warm)' },
]

function Counter({ stat, animate }: { stat: Stat; animate: boolean }) {
  const [display, setDisplay] = useState(stat.value !== null ? 0 : stat.prefix || '')
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (!animate || hasAnimated.current || stat.value === null) return
    hasAnimated.current = true

    const target = stat.value
    const duration = 1.4
    const start = performance.now()

    const step = (now: number) => {
      const elapsed = (now - start) / 1000
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 4)
      const current = Math.round(eased * target)
      setDisplay(current)
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [animate, stat.value, stat.prefix])

  return (
    <span style={{ color: stat.accent }}>
      {stat.prefix && stat.value === null ? stat.prefix : display}
      {stat.suffix}
    </span>
  )
}

export default function Stats() {
  const sectionRef = useScrollReveal<HTMLElement>({ start: 'top 70%' })
  const [animate, setAnimate] = useState(false)
  const inViewRef = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !inViewRef.current) {
          inViewRef.current = true
          setAnimate(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="reveal-section py-[100px] px-10 border-y border-border"
    >
      <div className="max-w-[900px] mx-auto">
        <p className="font-mono text-accent text-[11px] tracking-[4px] uppercase mb-4">
          // stats
        </p>
        <h2 className="font-display text-[clamp(32px,5vw,56px)] font-extrabold tracking-[-2px] mb-14 leading-none">
          Numbers that<br />don't lie
        </h2>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-px bg-border">
          {STATS.map((stat, i) => (
            <div
              key={i}
              className="bg-bg px-7 py-9 relative overflow-hidden"
            >
              {/* Subtle top accent */}
              <div 
                className="absolute top-0 left-0 right-0 h-0.5 opacity-40"
                style={{
                  background: `linear-gradient(to right, ${stat.accent}, transparent)`,
                }}
              />

              <div className="font-display text-[clamp(48px,6vw,72px)] font-extrabold leading-none mb-2">
                <Counter stat={stat} animate={animate} />
              </div>
              <p className="font-mono text-xs text-text tracking-[1px] uppercase mb-1">
                {stat.label}
              </p>
              <p className="text-[11px] text-dim font-mono">
                {stat.subLabel}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
