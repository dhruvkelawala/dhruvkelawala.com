import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Particle field that reacts to mouse
function Particles({ count = 2000 }: { count?: number }) {
  const meshRef = useRef<THREE.Points>(null)

  const mouse = useRef({ x: 0, y: 0 })
  const target = useRef({ x: 0, y: 0 })
  const rafRef = useRef<number | null>(null)
  const latestMouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      latestMouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      latestMouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2

      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(() => {
          mouse.current.x = latestMouse.current.x
          mouse.current.y = latestMouse.current.y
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

  const [positions, sizes] = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10
      sizes[i] = Math.random() * 2 + 0.5
    }
    return [positions, sizes]
  }, [count])

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.elapsedTime

    // Smooth follow mouse
    target.current.x += (mouse.current.x - target.current.x) * 0.05
    target.current.y += (mouse.current.y - target.current.y) * 0.05

    meshRef.current.rotation.y = target.current.x * 0.2 + t * 0.02
    meshRef.current.rotation.x = -target.current.y * 0.1 + Math.sin(t * 0.1) * 0.05

    // Animate individual particles
    const positions = meshRef.current.geometry.attributes.position.array as Float32Array
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 1] += Math.sin(t * 0.5 + i * 0.01) * 0.001
    }
    meshRef.current.geometry.attributes.position.needsUpdate = true
  })

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1))
    return geo
  }, [positions, sizes])

  return (
    <points ref={meshRef} geometry={geometry}>
      <pointsMaterial
        size={0.03}
        color="#00ff88"
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

// Floating geometric ring
function GeometricRing() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.elapsedTime
    meshRef.current.rotation.x = t * 0.15
    meshRef.current.rotation.z = t * 0.08
    meshRef.current.position.y = Math.sin(t * 0.5) * 0.15
  })

  return (
    <mesh ref={meshRef} position={[3.5, 0, -2]}>
      <torusGeometry args={[1.2, 0.015, 16, 100]} />
      <meshBasicMaterial color="#00ff88" transparent opacity={0.15} />
    </mesh>
  )
}

function SmallRing() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.elapsedTime
    meshRef.current.rotation.y = t * 0.2
    meshRef.current.rotation.x = t * 0.12
  })

  return (
    <mesh ref={meshRef} position={[-3, -0.5, -1]}>
      <torusGeometry args={[0.6, 0.01, 16, 60]} />
      <meshBasicMaterial color="#ff6b35" transparent opacity={0.2} />
    </mesh>
  )
}

export default function HeroCanvas() {
  const dpr: [number, number] = typeof window !== 'undefined' && window.innerWidth < 768 ? [1, 1.25] : [1, 1.5]

  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 75 }}
      style={{ background: 'transparent' }}
      gl={{ antialias: true, alpha: true }}
      dpr={dpr}
    >
      <Particles count={1800} />
      <GeometricRing />
      <SmallRing />
      <ambientLight intensity={0.5} />
    </Canvas>
  )
}
