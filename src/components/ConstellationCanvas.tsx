import { memo, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { BRIGHTNESS_CONFIG } from './constellationData'
import type { Project } from './constellationData'

function StarField({ projects, hoveredIndex, connections }: { projects: Project[]; hoveredIndex: number | null; connections: [number, number][] }) {
  const groupRef = useRef<THREE.Group>(null)
  const mouse = useRef({ x: 0, y: 0 })
  const rafRef = useRef<number | null>(null)
  const latest = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      latest.current.x = (e.clientX / window.innerWidth - 0.5) * 0.5
      latest.current.y = -(e.clientY / window.innerHeight - 0.5) * 0.3

      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(() => {
          mouse.current.x = latest.current.x
          mouse.current.y = latest.current.y
          rafRef.current = null
        })
      }
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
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
    connections.forEach(([a, b]) => {
      points.push(new THREE.Vector3(projects[a].x, projects[a].y, projects[a].z))
      points.push(new THREE.Vector3(projects[b].x, projects[b].y, projects[b].z))
    })
    return new THREE.BufferGeometry().setFromPoints(points)
  }, [connections, projects])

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

const ConstellationCanvas = memo(function ConstellationCanvas({ projects, hoveredIndex, connections }: { projects: Project[]; hoveredIndex: number | null; connections: [number, number][] }) {
  const dpr: [number, number] = typeof window !== 'undefined' && window.innerWidth < 768 ? [1, 1.25] : [1, 1.5]

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
      dpr={dpr}
    >
      <StarField projects={projects} hoveredIndex={hoveredIndex} connections={connections} />
    </Canvas>
  )
})

export default ConstellationCanvas
