import { memo, useCallback, useEffect, useRef } from 'react'

interface WorkCard {
  company: string
  role: string
  description: string
  impact: string
  tags: string[]
  accent: string
}

const WORK: WorkCard[] = [
  {
    company: 'Ready (formerly Argent)',
    role: 'Senior Frontend Engineer',
    description: 'Shipping agent-native products that feel invisible. Bridging the gap between users and agents, APIs, and shipped code.',
    impact: 'Building tools that make complex AI interactions feel like magic.',
    tags: ['ai-agents', 'openclaw', 'typescript', 'react'],
    accent: 'var(--accent)',
  },
  {
    company: 'OpenClaw Ecosystem',
    role: 'Skill Developer',
    description: 'Writing skills for AI frameworks. Built the gousto-agent-skill for 9,000+ recipe searches and extending agent capabilities.',
    impact: 'Teaching AI agents how to execute real-world tasks natively.',
    tags: ['openclaw', 'ai-agents', 'shell', 'llms'],
    accent: 'var(--warm)',
  },
  {
    company: 'Starknet Ecosystem',
    role: 'Core Contributor',
    description: 'Spent years making self-custody accessible to millions. Core contributor to Argent X and built web3-starknet-react used by thousands of developers.',
    impact: 'If you\'ve used Starknet, you\'ve probably run my code.',
    tags: ['starknet', 'react', 'typescript', 'web3'],
    accent: '#00cc6a',
  },
]

const TiltCard = memo(function TiltCard({ card }: { card: WorkCard }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number | null>(null)
  const latest = useRef({ x: 0, y: 0, rect: null as DOMRect | null })

  const update = useCallback(() => {
    const rect = latest.current.rect
    if (!rect || !cardRef.current || !glowRef.current) {
      rafRef.current = null
      return
    }

    const x = latest.current.x - rect.left
    const y = latest.current.y - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    const rotX = -((y - cy) / cy) * 8
    const rotY = ((x - cx) / cx) * 8

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`
    glowRef.current.style.background = `radial-gradient(circle at ${(x / rect.width) * 100}% ${(y / rect.height) * 100}%, ${card.accent}12 0%, transparent 60%)`
    rafRef.current = null
  }, [card.accent])

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    latest.current = {
      x: e.clientX,
      y: e.clientY,
      rect: e.currentTarget.getBoundingClientRect(),
    }

    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(update)
    }
  }, [update])

  const onMouseLeave = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)'
    }
    if (glowRef.current) {
      glowRef.current.style.background = `radial-gradient(circle at 50% 50%, ${card.accent}12 0%, transparent 60%)`
    }
  }, [card.accent])

  useEffect(() => () => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
  }, [])

  return (
    <div
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        position: 'relative',
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 2,
        padding: '40px 36px',
        transition: 'transform 0.1s ease, box-shadow 0.3s ease',
        transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)',
        willChange: 'transform',
        cursor: 'default',
        overflow: 'hidden',
      }}
    >
      {/* Mouse follow glow */}
      <div
        ref={glowRef}
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 50% 50%, ${card.accent}12 0%, transparent 60%)`,
          pointerEvents: 'none',
          transition: 'background 0.1s',
        }}
      />

      {/* Top accent line */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: 1,
        background: `linear-gradient(to right, ${card.accent}, transparent)`,
      }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20, flexWrap: 'wrap', gap: 8 }}>
        <h3 className="font-display" style={{ fontSize: 28, fontWeight: 800, letterSpacing: -1 }}>
          {card.company}
        </h3>
        <span className="font-mono" style={{ fontSize: 11, color: card.accent, letterSpacing: 2, textTransform: 'uppercase', paddingTop: 4 }}>
          {card.role}
        </span>
      </div>

      <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--dim)', marginBottom: 16 }}>
        {card.description}
      </p>

      <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--text)', fontStyle: 'italic', borderLeft: `2px solid ${card.accent}`, paddingLeft: 16, marginBottom: 24, opacity: 0.8 }}>
        {card.impact}
      </p>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {card.tags.map((tag) => (
          <span
            key={tag}
            className="font-mono"
            style={{
              fontSize: 10,
              padding: '4px 10px',
              border: `1px solid ${card.accent}33`,
              color: card.accent,
              letterSpacing: 1,
              textTransform: 'uppercase',
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
})

export default function Work() {
  return (
    <section
      id="work"
      className="reveal-section"
      style={{ padding: '100px 40px', maxWidth: 900, margin: '0 auto' }}
    >
      <p className="font-mono" style={{ color: 'var(--accent)', fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', marginBottom: 16 }}>
        // work
      </p>
      <h2 className="font-display" style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, letterSpacing: -2, marginBottom: 16, lineHeight: 1 }}>
        Building things<br />people trust
      </h2>
      <p style={{ fontSize: 16, color: 'var(--dim)', marginBottom: 56, maxWidth: 480, lineHeight: 1.7 }}>
        Agent-native products, AI framework skills, and the kind of frontend that just works because execution is everything.
      </p>

      <div style={{ display: 'grid', gap: 16 }}>
        {WORK.map((card) => (
          <TiltCard key={card.company} card={card} />
        ))}
      </div>
    </section>
  )
}
