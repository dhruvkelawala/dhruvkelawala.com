import { useRef, useState } from 'react'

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
    company: 'Argent',
    role: 'Senior Frontend Engineer',
    description: 'Leading the multichain expansion — adding full EVM support to the most popular Starknet wallet. React, TypeScript, account abstraction architecture that handles millions in user funds.',
    impact: 'If you\'ve self-custodied on Starknet, you\'ve touched my code.',
    tags: ['starknet', 'EVM', 'account abstraction', 'react', 'typescript'],
    accent: 'var(--accent)',
  },
  {
    company: 'starknet.js',
    role: 'Core Contributor',
    description: 'Major contributor to the JavaScript SDK that most Starknet dApps depend on. Deep into the protocol — transaction encoding, contract calls, multicall optimisation.',
    impact: 'If you\'ve used Starknet, you\'ve run my code.',
    tags: ['open source', 'SDK', 'typescript', 'starknet', 'protocol'],
    accent: 'var(--warm)',
  },
]

function TiltCard({ card }: { card: WorkCard }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)')
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 })

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    const rotX = -(y - cy) / cy * 8
    const rotY = (x - cx) / cx * 8
    setTransform(`perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`)
    setGlowPos({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 })
  }

  const onMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)')
    setGlowPos({ x: 50, y: 50 })
  }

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
        transform,
        willChange: 'transform',
        cursor: 'default',
        overflow: 'hidden',
      }}
    >
      {/* Mouse follow glow */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, ${card.accent}12 0%, transparent 60%)`,
        pointerEvents: 'none',
        transition: 'background 0.1s',
      }} />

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
}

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
        Crypto wallets, blockchain SDKs, and the kind of frontend that has to be right because real money is on the line.
      </p>

      <div style={{ display: 'grid', gap: 16 }}>
        {WORK.map((card) => (
          <TiltCard key={card.company} card={card} />
        ))}
      </div>
    </section>
  )
}
