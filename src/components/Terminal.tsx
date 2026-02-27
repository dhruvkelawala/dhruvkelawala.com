import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface Line {
  type: 'command' | 'output' | 'blank'
  content: string
  highlight?: string
}

const LINES: Line[] = [
  { type: 'command', content: 'whoami' },
  { type: 'output', content: 'frontend engineer who accidentally became a web3 person' },
  { type: 'blank', content: '' },
  { type: 'command', content: 'cat ./career.json | jq ".role"' },
  { type: 'output', content: '"Senior Frontend Engineer @ Argent"', highlight: 'Argent' },
  { type: 'blank', content: '' },
  { type: 'command', content: 'git log --author="dhruv" starknet.js | wc -l' },
  { type: 'output', content: '// if you\'ve used starknet, you\'ve run my code' },
  { type: 'blank', content: '' },
  { type: 'command', content: 'cat ./personal.txt' },
  { type: 'output', content: '9 tattoos. 1 very needy cat. mass espresso consumption.' },
  { type: 'output', content: 'London. Soho office. Ship fast, break tastefully.' },
]

function TerminalLine({ line, visible }: { line: Line; visible: boolean }) {
  if (!visible) return null

  if (line.type === 'blank') return <div style={{ height: 8 }} />

  if (line.type === 'command') {
    return (
      <div className="font-mono" style={{ display: 'flex', gap: 8, marginBottom: 4 }}>
        <span style={{ color: 'var(--accent)', userSelect: 'none' }}>❯</span>
        <span style={{ color: 'var(--text)' }}>{line.content}</span>
      </div>
    )
  }

  return (
    <div className="font-mono" style={{ paddingLeft: 20, marginBottom: 4 }}>
      <span style={{ color: 'var(--dim)', fontSize: 13 }}>
        {line.content.split(line.highlight || '|||').map((part, i, arr) =>
          i < arr.length - 1 ? (
            <span key={i}>
              {part}
              <span style={{ color: 'var(--warm)' }}>{line.highlight}</span>
            </span>
          ) : part
        )}
      </span>
    </div>
  )
}

export default function Terminal() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visibleCount, setVisibleCount] = useState(0)
  const [started, setStarted] = useState(false)
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    ScrollTrigger.create({
      trigger: el,
      start: 'top 70%',
      once: true,
      onEnter: () => setStarted(true),
    })
  }, [])

  useEffect(() => {
    if (!started) return
    let i = 0
    const interval = setInterval(() => {
      i++
      setVisibleCount(i)
      if (i >= LINES.length) clearInterval(interval)
    }, 320)
    return () => clearInterval(interval)
  }, [started])

  // Cursor blink
  useEffect(() => {
    const interval = setInterval(() => setShowCursor(c => !c), 530)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="reveal-section"
      style={{ padding: '100px 40px', maxWidth: 900, margin: '0 auto' }}
    >
      <p className="font-mono" style={{ color: 'var(--accent)', fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', marginBottom: 16 }}>
        // about
      </p>
      <h2 className="font-display" style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, letterSpacing: -2, marginBottom: 48, lineHeight: 1 }}>
        The file no recruiter<br />ever asked for
      </h2>

      <div
        className="scanlines"
        style={{
          position: 'relative',
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 4,
          overflow: 'hidden',
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 14,
        }}
      >
        {/* Title bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '12px 16px',
          borderBottom: '1px solid var(--border)',
          background: 'rgba(255,255,255,0.02)',
        }}>
          {['#ff5f57', '#ffbd2e', '#28c840'].map((c, i) => (
            <div key={i} style={{ width: 12, height: 12, borderRadius: '50%', background: c }} />
          ))}
          <span className="font-mono" style={{ marginLeft: 8, fontSize: 11, color: 'var(--dim)' }}>
            dhruv@kelawala — zsh
          </span>
        </div>

        {/* Body */}
        <div style={{ padding: '24px 20px', minHeight: 280 }}>
          {LINES.map((line, i) => (
            <TerminalLine key={i} line={line} visible={i < visibleCount} />
          ))}
          {/* Cursor */}
          <div className="font-mono" style={{ display: 'flex', gap: 8, marginTop: 4 }}>
            <span style={{ color: 'var(--accent)' }}>❯</span>
            <span
              style={{
                display: 'inline-block',
                width: 8,
                height: 16,
                background: showCursor ? 'var(--accent)' : 'transparent',
                verticalAlign: 'middle',
              }}
            />
          </div>
        </div>

        {/* CRT glow */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 0%, rgba(0,255,136,0.03) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
      </div>
    </section>
  )
}
