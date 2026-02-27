import { memo, useEffect, useRef, useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

interface Line {
  type: 'command' | 'output' | 'blank'
  content: string
  highlight?: string
}

const LINES: Line[] = [
  { type: 'command', content: 'whoami' },
  { type: 'output', content: 'frontend engineer bridging gaps between users, agents & APIs' },
  { type: 'blank', content: '' },
  { type: 'command', content: 'cat ./career.json | jq ".role"' },
  { type: 'output', content: '"Senior Frontend Engineer @ Ready"', highlight: 'Ready' },
  { type: 'blank', content: '' },
  { type: 'command', content: 'ls -l ~/.openclaw/skills | grep gousto' },
  { type: 'output', content: 'drwxr-xr-x 4 dhruv staff 128 Feb 27 15:00 gousto-agent-skill' },
  { type: 'blank', content: '' },
  { type: 'command', content: 'cat ./personal.txt' },
  { type: 'output', content: '9 tattoos. 1 very needy cat. mass espresso consumption.' },
  { type: 'output', content: 'London. Ship fast, break tastefully.' },
]

const TerminalLine = memo(function TerminalLine({ line, visible }: { line: Line; visible: boolean }) {
  if (!visible) return null

  if (line.type === 'blank') return <div className="h-2" />

  if (line.type === 'command') {
    return (
      <div className="font-mono flex gap-2 mb-1">
        <span className="text-accent select-none">❯</span>
        <span className="text-text">{line.content}</span>
      </div>
    )
  }

  return (
    <div className="font-mono pl-5 mb-1">
      <span className="text-dim text-[13px]">
        {line.content.split(line.highlight || '|||').map((part, i, arr) =>
          i < arr.length - 1 ? (
            <span key={i}>
              {part}
              <span className="text-warm">{line.highlight}</span>
            </span>
          ) : part
        )}
      </span>
    </div>
  )
})

export default function Terminal() {
  const sectionRef = useScrollReveal<HTMLElement>({ start: 'top 70%' })
  const [visibleCount, setVisibleCount] = useState(0)
  const [started, setStarted] = useState(false)
  const [showCursor, setShowCursor] = useState(true)
  const lastCount = useRef(0)
  const lastCursorState = useRef(true)
  const inViewRef = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !inViewRef.current) {
          inViewRef.current = true
          setStarted(true)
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

  useEffect(() => {
    if (!started) return
    const start = performance.now()
    let frameId: number | null = null

    const step = (now: number) => {
      const elapsed = now - start
      const nextCount = Math.min(LINES.length, Math.floor(elapsed / 320) + 1)
      if (nextCount !== lastCount.current) {
        lastCount.current = nextCount
        setVisibleCount(nextCount)
      }
      if (nextCount < LINES.length) {
        frameId = requestAnimationFrame(step)
      }
    }

    frameId = requestAnimationFrame(step)
    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId)
    }
  }, [started])

  // Cursor blink
  useEffect(() => {
    const start = performance.now()
    let frameId: number | null = null

    const tick = (now: number) => {
      const show = Math.floor((now - start) / 530) % 2 === 0
      if (show !== lastCursorState.current) {
        lastCursorState.current = show
        setShowCursor(show)
      }
      frameId = requestAnimationFrame(tick)
    }

    frameId = requestAnimationFrame(tick)
    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="reveal-section py-[100px] px-10 max-w-[900px] mx-auto"
    >
      <p className="font-mono text-accent text-[11px] tracking-[4px] uppercase mb-4">
        // about
      </p>
      <h2 className="font-display text-[clamp(32px,5vw,56px)] font-extrabold tracking-[-2px] mb-12 leading-none">
        The file no recruiter<br />ever asked for
      </h2>

      <div
        className="scanlines relative bg-surface border border-border rounded overflow-hidden font-mono text-sm"
      >
        {/* Title bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-white/[0.02]">
          {['#ff5f57', '#ffbd2e', '#28c840'].map((c, i) => (
            <div key={i} className="w-3 h-3 rounded-full" style={{ background: c }} />
          ))}
          <span className="font-mono ml-2 text-[11px] text-dim">
            dhruv@kelawala — zsh
          </span>
        </div>

        {/* Body */}
        <div className="px-5 py-6 min-h-[280px]">
          {LINES.map((line, i) => (
            <TerminalLine key={i} line={line} visible={i < visibleCount} />
          ))}
          {/* Cursor */}
          <div className="font-mono flex gap-2 mt-1">
            <span className="text-accent">❯</span>
            <span
              className="inline-block w-2 h-4 align-middle"
              style={{ background: showCursor ? 'var(--color-accent)' : 'transparent' }}
            />
          </div>
        </div>

        {/* CRT glow */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 50% 0%, rgba(0,255,136,0.03) 0%, transparent 70%)',
          }}
        />
      </div>
    </section>
  )
}
