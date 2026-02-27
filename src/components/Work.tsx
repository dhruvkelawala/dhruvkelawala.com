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
    accent: 'var(--color-accent)',
  },
  {
    company: 'OpenClaw Ecosystem',
    role: 'Skill Developer',
    description: 'Writing skills for AI frameworks. Built the gousto-agent-skill for 9,000+ recipe searches and extending agent capabilities.',
    impact: 'Teaching AI agents how to execute real-world tasks natively.',
    tags: ['openclaw', 'ai-agents', 'shell', 'llms'],
    accent: 'var(--color-warm)',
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
      className="relative bg-surface border border-border rounded-sm px-9 py-10 transition-[transform,box-shadow] duration-100 will-change-transform cursor-default overflow-hidden"
      style={{ transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)' }}
    >
      {/* Mouse follow glow */}
      <div
        ref={glowRef}
        className="absolute inset-0 pointer-events-none transition-[background] duration-100"
        style={{ background: `radial-gradient(circle at 50% 50%, ${card.accent}12 0%, transparent 60%)` }}
      />

      {/* Top accent line */}
      <div 
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: `linear-gradient(to right, ${card.accent}, transparent)` }}
      />

      <div className="flex justify-between items-start mb-5 flex-wrap gap-2">
        <h3 className="font-display text-[28px] font-extrabold tracking-[-1px]">
          {card.company}
        </h3>
        <span 
          className="font-mono text-[11px] tracking-[2px] uppercase pt-1"
          style={{ color: card.accent }}
003e
          {card.role}
        </span>
      </div>

      <p className="text-[15px] leading-[1.7] text-dim mb-4">
        {card.description}
      </p>

      <p 
        className="text-sm leading-[1.6] text-text italic pl-4 mb-6 opacity-80"
        style={{ borderLeft: `2px solid ${card.accent}` }}
      >
        {card.impact}
      </p>

      <div className="flex gap-2 flex-wrap">
        {card.tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-[10px] px-2.5 py-1 tracking-[1px] uppercase"
            style={{
              border: `1px solid ${card.accent}33`,
              color: card.accent,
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
      className="reveal-section py-[100px] px-10 max-w-[900px] mx-auto"
    >
      <p className="font-mono text-accent text-[11px] tracking-[4px] uppercase mb-4">
        // work
      </p>
      <h2 className="font-display text-[clamp(32px,5vw,56px)] font-extrabold tracking-[-2px] mb-4 leading-none">
        Building things<br />people trust
      </h2>
      <p className="text-base text-dim mb-14 max-w-[480px] leading-[1.7]">
        Agent-native products, AI framework skills, and the kind of frontend that just works because execution is everything.
      </p>

      <div className="grid gap-4">
        {WORK.map((card) => (
          <TiltCard key={card.company} card={card} />
        ))}
      </div>
    </section>
  )
}
