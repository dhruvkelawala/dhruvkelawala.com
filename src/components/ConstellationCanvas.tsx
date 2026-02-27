import { memo } from 'react'
import { BRIGHTNESS_CONFIG } from './constellationData'
import type { Project } from './constellationData'

// Map project coordinates [-3, 3] to percentage [0, 100]
function mapToPercent(val: number, min = -3, max = 3): number {
  return ((val - min) / (max - min)) * 100
}

// Get star size in pixels based on brightness config
function getStarSize(size: number, isHovered: boolean): number {
  const baseSize = size * 70
  return isHovered ? baseSize * 1.5 : baseSize
}

// Get glow size in pixels
function getGlowSize(glowSize: number, isHovered: boolean): number {
  const baseSize = glowSize * 200
  return isHovered ? baseSize * 1.5 : baseSize
}

const ConstellationCanvas = memo(function ConstellationCanvas({
  projects,
  hoveredIndex,
  connections,
  onStarHover,
  onStarLeave,
}: {
  projects: Project[]
  hoveredIndex: number | null
  connections: [number, number][]
  onStarHover: (index: number, x: number, y: number) => void
  onStarLeave: () => void
}) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* SVG Connection Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {connections.map(([a, b], i) => {
          const p1 = projects[a]
          const p2 = projects[b]
          const x1 = mapToPercent(p1.x)
          const y1 = mapToPercent(-p1.y)
          const x2 = mapToPercent(p2.x)
          const y2 = mapToPercent(-p2.y)

          return (
            <line
              key={i}
              x1={`${x1}%`}
              y1={`${y1}%`}
              x2={`${x2}%`}
              y2={`${y2}%`}
              stroke="#00ff88"
              strokeOpacity={0.2}
              strokeWidth={1}
            />
          )
        })}
      </svg>

      {/* Stars */}
      {projects.map((p, i) => {
        const cfg = BRIGHTNESS_CONFIG[p.brightness]
        const isHovered = hoveredIndex === i
        const x = mapToPercent(p.x)
        const y = mapToPercent(-p.y)
        const starSize = getStarSize(cfg.size, isHovered)
        const glowSize = getGlowSize(cfg.glowSize, isHovered)

        return (
          <div
            key={p.name}
            onMouseEnter={(e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              onStarHover(i, rect.left + rect.width / 2, rect.top + rect.height / 2)
            }}
            onMouseLeave={onStarLeave}
            className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-[5]"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            {/* Hit area - larger than visible star for easier hovering */}
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                width: Math.max(40, glowSize),
                height: Math.max(40, glowSize),
              }}
            />
            {/* Glow halo */}
            <div
              className={`
                absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full 
                transition-all duration-200 ease-out pointer-events-none
                ${p.brightness === 'bright' ? 'animate-pulse-star' : ''}
              `}
              style={{
                width: glowSize,
                height: glowSize,
                background: `radial-gradient(circle, ${p.color}${isHovered ? '40' : '20'}, transparent 70%)`,
                opacity: isHovered ? 1 : cfg.opacity,
              }}
            />
            {/* Core star */}
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-200 ease-out pointer-events-none"
              style={{
                width: starSize,
                height: starSize,
                background: p.color,
                opacity: isHovered ? 1 : cfg.opacity,
                boxShadow: p.brightness === 'bright' ? `0 0 ${isHovered ? 16 : 8}px ${p.color}` : 'none',
              }}
            />
          </div>
        )
      })}
    </div>
  )
})

export default ConstellationCanvas
