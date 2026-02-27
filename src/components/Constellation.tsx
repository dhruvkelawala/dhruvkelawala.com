import { useRef, useEffect, useState, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface Project {
  name: string
  desc: string
  x: number
  y: number
  z: number
  brightness: 'bright' | 'medium' | 'dim'
  color: string
}

const PROJECTS: Project[] = [
  { name: 'forayy', desc: 'urban missions app', x: -1.8, y: 0.8, z: 0, brightness: 'bright', color: '#00ff88' },
  { name: 'openclaw agents', desc: 'AI agent orchestration', x: 1.2, y: 0.5, z: 0.5, brightness: 'bright', color: '#00ff88' },
  { name: 'argent-x-multichain', desc: 'EVM + Starknet wallet', x: -0.2, y: -0.6, z: -0.3, brightness: 'medium', color: '#00cc6a' },
  { name: 'mission-control', desc: 'multi-agent dashboard', x: 2.1, y: -0.8, z: 0.2, brightness: 'medium', color: '#00cc6a' },
  { name: 'starknet-cli', desc: 'StarkNet developer tool', x: -2.3, y: -1.0, z: -0.5, brightness: 'dim', color: '#006633' },
  { name: 'polyclaw', desc: 'polygon AI tool', x: 0.6, y: 1.4, z: -0.8, brightness: 'dim', color: '#006633' },
  { name: 'sumoplay', desc: 'cat cam project', x: -1.0, y: -1.8, z: 0.3, brightness: 'dim', color: '#006633' },
]

const CONNECTIONS: [number, number][] = [
  [0, 2], [1, 2], [1, 3], [2, 4], [3, 5], [0, 6],
]

const BRIGHTNESS_CONFIG = {
  bright: { size: 0.12, opacity: 1.0, glowSize: 0.3 },
  medium: { size: 0.07, opacity: 0.55, glowSize: 0.18 },
  dim: { size: 0.045, opacity: 0.22, glowSize: 0.1 },
}

function StarField({ projects, hoveredIndex }: { projects: Project[]; hoveredIndex: number | null }) {
  const groupRef = useRef<THREE.Group>(null)
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 0.5
      mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 0.3
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.elapsedTime
    groupRef.current.rotation.y += (mouse.current.x * 0.3 - groupRef.current.rotation.y) * 0.03
    groupRef.current.rotation.x += (mouse.current.y * 0.15 - groupRef.current.rotation.x) * 0.03
    groupRef.current.position.y = Math.sin(t * 0.2) * 0.05
  })

  // Connection lines geometry
  const linesGeometry = useMemo(() => {
    const points: THREE.Vector3[] = []
    CONNECTIONS.forEach(([a, b]) => {
      points.push(new THREE.Vector3(projects[a].x, projects[a].y, projects[a].z))
      points.push(new THREE.Vector3(projects[b].x, projects[b].y, projects[b].z))
    })
    const geo = new THREE.BufferGeometry().setFromPoints(points)
    return geo
  }, [projects])

  return (
    <group ref={groupRef}>
      {/* Connection lines */}
      <lineSegments geometry={linesGeometry}>
        <lineBasicMaterial color="#00ff88" transparent opacity={0.08} />
      </lineSegments>

      {/* Stars */}
      {projects.map((p, i) => {
        const cfg = BRIGHTNESS_CONFIG[p.brightness]
        const isHovered = hoveredIndex === i

        return (
          <group key={p.name} position={[p.x, p.y, p.z]}>
            {/* Glow halo */}
            <mesh>
              <sphereGeometry args={[isHovered ? cfg.glowSize * 2 : cfg.glowSize, 8, 8]} />
              <meshBasicMaterial
                color={p.color}
                transparent
                opacity={isHovered ? 0.15 : 0.05}
              />
            </mesh>
            {/* Core star */}
            <mesh>
              <sphereGeometry args={[isHovered ? cfg.size * 1.8 : cfg.size, 8, 8]} />
              <meshBasicMaterial
                color={p.color}
                transparent
                opacity={isHovered ? 1 : cfg.opacity}
              />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

export default function Constellation() {
  const sectionRef = useRef<HTMLElement>(null)
  const canvasWrapRef = useRef<HTMLDivElement>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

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

  // Simple raycasting via pointer position → nearest star approximation
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height

    setMousePos({ x: e.clientX, y: e.clientY })

    // Map to roughly [-3, 3] range
    const wx = (px - 0.5) * 6
    const wy = -(py - 0.5) * 3

    let closest = -1
    let closestDist = Infinity
    PROJECTS.forEach((p, i) => {
      const d = Math.sqrt((p.x - wx) ** 2 + (p.y - wy) ** 2)
      if (d < closestDist) {
        closestDist = d
        closest = i
      }
    })
    setHoveredIndex(closestDist < 0.8 ? closest : null)
  }

  const hoveredProject = hoveredIndex !== null ? PROJECTS[hoveredIndex] : null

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
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredIndex(null)}
        style={{
          position: 'relative',
          height: 420,
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 2,
          overflow: 'hidden',
          opacity: 0,
        }}
      >
        <Canvas
          camera={{ position: [0, 0, 5], fov: 60 }}
          gl={{ antialias: true, alpha: true }}
          style={{ background: 'transparent' }}
        >
          <StarField projects={PROJECTS} hoveredIndex={hoveredIndex} />
        </Canvas>

        {/* Background star dust */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 30% 40%, rgba(0,255,136,0.03) 0%, transparent 60%)',
          pointerEvents: 'none',
        }} />

        {/* Tooltip */}
        {hoveredProject && (
          <div
            style={{
              position: 'absolute',
              left: Math.min(mousePos.x - (sectionRef.current?.getBoundingClientRect().left || 40) - 40, 600),
              top: Math.max(20, mousePos.y - (sectionRef.current?.getBoundingClientRect().top || 0) - 60),
              background: 'var(--bg)',
              border: '1px solid var(--accent)',
              padding: '10px 16px',
              pointerEvents: 'none',
              zIndex: 10,
              minWidth: 160,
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
