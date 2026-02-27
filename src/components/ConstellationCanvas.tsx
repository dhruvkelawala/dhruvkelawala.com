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
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      {/* SVG Connection Lines */}
      <svg
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
      >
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
            style={{
              position: 'absolute',
              left: `${x}%`,
              top: `${y}%`,
              transform: 'translate(-50%, -50%)',
              cursor: 'pointer',
              zIndex: 5,
            }}
          >
            {/* Hit area - larger than visible star for easier hovering */}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                width: Math.max(40, glowSize),
                height: Math.max(40, glowSize),
                borderRadius: '50%',
              }}
            />
            {/* Glow halo */}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                width: glowSize,
                height: glowSize,
                borderRadius: '50%',
                background: `radial-gradient(circle, ${p.color}${isHovered ? '40' : '20'}, transparent 70%)`,
                opacity: isHovered ? 1 : cfg.opacity,
                transition: 'all 0.2s ease-out',
                animation: p.brightness === 'bright' ? 'pulse 3s ease-in-out infinite' : 'none',
                pointerEvents: 'none',
              }}
            />
            {/* Core star */}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                width: starSize,
                height: starSize,
                borderRadius: '50%',
                background: p.color,
                opacity: isHovered ? 1 : cfg.opacity,
                boxShadow: p.brightness === 'bright' ? `0 0 ${isHovered ? 16 : 8}px ${p.color}` : 'none',
                transition: 'all 0.2s ease-out',
                pointerEvents: 'none',
              }}
            />
          </div>
        )
      })}

      {/* CSS Animation */}
      <style>{`
        @keyframes pulse {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.8; }
          50% { transform: translate(-50%, -50%) scale(1.3); opacity: 1; }
        }
      `}</style>
    </div>
  )
})

export default ConstellationCanvas
