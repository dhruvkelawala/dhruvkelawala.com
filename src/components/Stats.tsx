import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface Stat {
  value: number | null
  suffix: string
  prefix?: string
  label: string
  subLabel: string
  accent: string
}

const STATS: Stat[] = [
  { value: 9, suffix: '', label: 'tattoos', subLabel: 'and counting', accent: 'var(--accent)' },
  { value: 1, suffix: '', label: 'very needy cat', subLabel: 'Sumo, British Shorthair', accent: 'var(--warm)' },
  { value: null, suffix: '', prefix: '∞', label: 'espressos consumed', subLabel: 'since 2018', accent: 'var(--accent)' },
  { value: 0, suffix: '', label: 'breakfasts eaten', subLabel: 'coffee counts though', accent: 'var(--warm)' },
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
      // Ease out quart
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
  const sectionRef = useRef<HTMLElement>(null)
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 70%',
      once: true,
      onEnter: () => setAnimate(true),
    })
  }, [])

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="reveal-section"
      style={{ padding: '100px 40px', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}
    >
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <p className="font-mono" style={{ color: 'var(--accent)', fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', marginBottom: 16 }}>
          // stats
        </p>
        <h2 className="font-display" style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, letterSpacing: -2, marginBottom: 56, lineHeight: 1 }}>
          Numbers that<br />don't lie
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 1,
          background: 'var(--border)',
        }}>
          {STATS.map((stat, i) => (
            <div
              key={i}
              style={{
                background: 'var(--bg)',
                padding: '36px 28px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Subtle top accent */}
              <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0,
                height: 2,
                background: `linear-gradient(to right, ${stat.accent}, transparent)`,
                opacity: 0.4,
              }} />

              <div
                className="font-display"
                style={{ fontSize: 'clamp(48px, 6vw, 72px)', fontWeight: 800, lineHeight: 1, marginBottom: 8 }}
              >
                <Counter stat={stat} animate={animate} />
              </div>
              <p className="font-mono" style={{ fontSize: 12, color: 'var(--text)', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 4 }}>
                {stat.label}
              </p>
              <p style={{ fontSize: 11, color: 'var(--dim)', fontFamily: 'JetBrains Mono, monospace' }}>
                {stat.subLabel}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
