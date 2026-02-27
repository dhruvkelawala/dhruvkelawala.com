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
      className="reveal-section py-[100px] px-10 max-w-[900px] mx-auto"
    >
      <p className="font-mono text-accent text-[11px] tracking-[4px] uppercase mb-4">
        // side quests
      </p>
      <h2 className="font-display text-[clamp(32px,5vw,56px)] font-extrabold tracking-[-2px] mb-4 leading-none">
        Things I build<br />at 2am
      </h2>
      <p className="text-[15px] text-dim mb-10 max-w-[440px] leading-[1.7]">
        Some ship. Some don't. Bright = alive. Dim = learned something.
      </p>

      {/* Legend */}
      <div className="flex gap-6 mb-6">
        {(['bright', 'medium', 'dim'] as const).map((b) => (
          <div key={b} className="flex items-center gap-2">
            <div 
              className="rounded-full"
              style={{
                width: b === 'bright' ? 10 : b === 'medium' ? 7 : 5,
                height: b === 'bright' ? 10 : b === 'medium' ? 7 : 5,
                background: BRIGHTNESS_CONFIG[b].opacity > 0.5 ? 'var(--color-accent)' : '#006633',
                opacity: BRIGHTNESS_CONFIG[b].opacity,
                boxShadow: b === 'bright' ? '0 0 8px var(--color-accent)' : 'none',
              }} 
            />
            <span className="font-mono text-[10px] text-dim uppercase tracking-[1px]">
              {b === 'bright' ? 'active' : b === 'medium' ? 'wip' : 'parked'}
            </span>
          </div>
        ))}
      </div>

      <div
        ref={canvasWrapRef}
        className="relative h-[420px] bg-surface border border-border rounded-sm overflow-hidden opacity-0 will-change-[opacity,transform] translate-z-0"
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
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 30% 40%, rgba(0,255,136,0.03) 0%, transparent 60%)',
          }} 
        />

        {/* Tooltip */}
        {hoveredProject && canvasWrapRef.current && (
          <div
            className="absolute bg-bg border border-accent px-4 py-2.5 pointer-events-none z-10 min-w-[160px] will-change-transform translate-z-0"
            style={{
              left: Math.max(10, Math.min(
                mousePos.x - canvasWrapRef.current.getBoundingClientRect().left + 15,
                canvasWrapRef.current.offsetWidth - 170
              )),
              top: Math.max(10, mousePos.y - canvasWrapRef.current.getBoundingClientRect().top - 60),
            }}
          >
            <p className="font-mono text-xs text-accent mb-0.5">
              {hoveredProject.name}
            </p>
            <p className="text-[11px] text-dim font-mono">
              {hoveredProject.desc}
            </p>
          </div>
        )}

        {/* Corner label */}
        <p className="font-mono absolute bottom-4 right-4 text-[10px] text-dim-2 tracking-[1px]">
          hover to explore
        </p>
      </div>
    </section>
  )
}
