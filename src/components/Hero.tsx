import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { gsap } from 'gsap'

// Particle field that reacts to mouse
function Particles({ count = 2000 }: { count?: number }) {
  const meshRef = useRef<THREE.Points>(null)

  const mouse = useRef({ x: 0, y: 0 })
  const target = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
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

export default function Hero() {
  const headingRef = useRef<HTMLDivElement>(null)
  const subRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 })
    tl.fromTo(headingRef.current,
      { opacity: 0, y: 60, skewY: 3 },
      { opacity: 1, y: 0, skewY: 0, duration: 1.1, ease: 'power4.out' }
    )
    .fromTo(subRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      '-=0.6'
    )
    .fromTo(ctaRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
      '-=0.5'
    )
  }, [])

  return (
    <section
      id="top"
      style={{
        position: 'relative',
        height: '100vh',
        minHeight: 700,
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* 3D Canvas */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <Canvas
          camera={{ position: [0, 0, 6], fov: 75 }}
          style={{ background: 'transparent' }}
          gl={{ antialias: true, alpha: true }}
        >
          <Particles count={1800} />
          <GeometricRing />
          <SmallRing />
          <ambientLight intensity={0.5} />
        </Canvas>
      </div>

      {/* Gradient vignette */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse at center, transparent 40%, var(--bg) 80%)',
        zIndex: 1,
        pointerEvents: 'none',
      }} />

      {/* Bottom fade */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 200,
        background: 'linear-gradient(to bottom, transparent, var(--bg))',
        zIndex: 1,
        pointerEvents: 'none',
      }} />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          padding: '0 40px',
          maxWidth: 900,
          margin: '0 auto',
          width: '100%',
        }}
      >
        <p
          className="font-mono"
          style={{ color: 'var(--accent)', fontSize: 12, letterSpacing: 4, textTransform: 'uppercase', marginBottom: 24 }}
        >
          dhruvkelawala.com
        </p>

        <div ref={headingRef} style={{ opacity: 0 }}>
          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(64px, 10vw, 120px)',
              fontWeight: 800,
              lineHeight: 0.9,
              letterSpacing: -4,
              marginBottom: 32,
            }}
          >
            Dhruv<br />
            Kela<span style={{ color: 'var(--accent)' }}>wala</span>
          </h1>
        </div>

        <div ref={subRef} style={{ opacity: 0, maxWidth: 520 }}>
          <p style={{ fontSize: 18, lineHeight: 1.7, color: 'var(--dim)', fontWeight: 400 }}>
            Building agent-native products that feel invisible.{' '}
            <span style={{ color: 'var(--text)', fontWeight: 500 }}>Sleep? What is that?</span>
          </p>
          <p style={{ fontSize: 14, color: 'var(--dim)', marginTop: 8, fontWeight: 300 }}>
            Senior Frontend Engineer · Ready · London
          </p>
        </div>

        <div ref={ctaRef} style={{ opacity: 0, marginTop: 40, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <a
            href="#work"
            data-cursor-hover
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '12px 28px',
              background: 'var(--accent)',
              color: 'var(--bg)',
              textDecoration: 'none',
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 1,
              textTransform: 'uppercase',
              fontFamily: 'JetBrains Mono, monospace',
            }}
          >
            See the work →
          </a>
          <a
            href="#contact"
            data-cursor-hover
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '12px 28px',
              border: '1px solid var(--border)',
              color: 'var(--text)',
              textDecoration: 'none',
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: 1,
              textTransform: 'uppercase',
              fontFamily: 'JetBrains Mono, monospace',
              transition: 'border-color 0.2s, color 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--accent)'
              e.currentTarget.style.color = 'var(--accent)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border)'
              e.currentTarget.style.color = 'var(--text)'
            }}
          >
            Ping me
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: 40,
          left: 40,
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 8,
        }}
      >
        <div
          style={{
            width: 1,
            height: 60,
            background: 'linear-gradient(to bottom, var(--accent), transparent)',
            animation: 'scroll-pulse 2s ease-in-out infinite',
          }}
        />
        <style>{`
          @keyframes scroll-pulse {
            0%, 100% { opacity: 0.3; transform: scaleY(1); }
            50% { opacity: 1; transform: scaleY(0.7); }
          }
        `}</style>
      </div>
    </section>
  )
}
