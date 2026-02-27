import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { gsap } from '../lib/gsap'
import { BRIGHTNESS_CONFIG, CONNECTIONS, PROJECTS } from './constellationData'
import ConstellationCanvas from './ConstellationCanvas'

export default function Constellation() {
  const sectionRef = useRef<HTMLElement>(null)
  const canvasWrapRef = useRef<HTMLDivElement>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [renderCanvas, setRenderCanvas] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const target = sectionRef.current
    if (!target) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRenderCanvas(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' }
    )

    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const el = canvasWrapRef.current
    if (!el) return

    gsap.fromTo(el,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', once: true },
      }
    )
  }, [])

  const handleStarHover = useCallback((index: number, x: number, y: number) => {
    setHoveredIndex(index)
    setMousePos({ x, y })
  }, [])

  const handleStarLeave = useCallback(() => {
    setHoveredIndex(null)
  }, [])

  const hoveredProject = useMemo(() => (hoveredIndex !== null ? PROJECTS[hoveredIndex] : null), [hoveredIndex])

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="reveal-section"
      style={{ padding: '100px 40px', maxWidth: 900, margin: '0 auto' }}
    >
      <p className="font-mono" style={{ color: 'var(--accent)', fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', marginBottom: 16 }}>
        // side quests
      </p>
      <h2 className="font-display" style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, letterSpacing: -2, marginBottom: 16, lineHeight: 1 }}>
        Things I build<br />at 2am
      </h2>
      <p style={{ fontSize: 15, color: 'var(--dim)', marginBottom: 40, maxWidth: 440, lineHeight: 1.7 }}>
        Some ship. Some don't. Bright = alive. Dim = learned something.
      </p>

      {/* Legend */}
      <div style={{ display: 'flex', gap: 24, marginBottom: 24 }}>
        {(['bright', 'medium', 'dim'] as const).map((b) => (
          <div key={b} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: b === 'bright' ? 10 : b === 'medium' ? 7 : 5,
              height: b === 'bright' ? 10 : b === 'medium' ? 7 : 5,
              borderRadius: '50%',
              background: BRIGHTNESS_CONFIG[b].opacity > 0.5 ? 'var(--accent)' : '#006633',
              opacity: BRIGHTNESS_CONFIG[b].opacity,
              boxShadow: b === 'bright' ? '0 0 8px var(--accent)' : 'none',
            }} />
            <span className="font-mono" style={{ fontSize: 10, color: 'var(--dim)', textTransform: 'uppercase', letterSpacing: 1 }}>
              {b === 'bright' ? 'active' : b === 'medium' ? 'wip' : 'parked'}
            </span>
          </div>
        ))}
      </div>

      <div
        ref={canvasWrapRef}
        style={{
          position: 'relative',
          height: 420,
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 2,
          overflow: 'hidden',
          opacity: 0,
          willChange: 'opacity, transform',
          transform: 'translateZ(0)',
        }}
      >
        {renderCanvas && (
          <ConstellationCanvas 
            projects={PROJECTS} 
            hoveredIndex={hoveredIndex} 
            connections={CONNECTIONS}
            onStarHover={handleStarHover}
            onStarLeave={handleStarLeave}
          />
        )}

        {/* Background star dust */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 30% 40%, rgba(0,255,136,0.03) 0%, transparent 60%)',
          pointerEvents: 'none',
        }} />

        {/* Tooltip */}
        {hoveredProject && canvasWrapRef.current && (
          <div
            style={{
              position: 'absolute',
              left: Math.max(10, Math.min(
                mousePos.x - canvasWrapRef.current.getBoundingClientRect().left + 15,
                canvasWrapRef.current.offsetWidth - 170
              )),
              top: Math.max(10, mousePos.y - canvasWrapRef.current.getBoundingClientRect().top - 60),
              background: 'var(--bg)',
              border: '1px solid var(--accent)',
              padding: '10px 16px',
              pointerEvents: 'none',
              zIndex: 10,
              minWidth: 160,
              willChange: 'transform',
              transform: 'translateZ(0)',
            }}
          >
            <p className="font-mono" style={{ fontSize: 12, color: 'var(--accent)', marginBottom: 2 }}>
              {hoveredProject.name}
            </p>
            <p style={{ fontSize: 11, color: 'var(--dim)', fontFamily: 'JetBrains Mono, monospace' }}>
              {hoveredProject.desc}
            </p>
          </div>
        )}

        {/* Corner label */}
        <p className="font-mono" style={{
          position: 'absolute',
          bottom: 16,
          right: 16,
          fontSize: 10,
          color: 'var(--dim-2)',
          letterSpacing: 1,
        }}>
          hover to explore
        </p>
      </div>
    </section>
  )
}
