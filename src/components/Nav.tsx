import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

const links = [
  { label: 'work', href: '#work' },
  { label: 'projects', href: '#projects' },
  { label: 'stats', href: '#stats' },
  { label: 'ping', href: '#contact' },
]

export default function Nav() {
  const navRef = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return

    gsap.fromTo(nav,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.5, ease: 'power3.out' }
    )

    let rafId: number | null = null
    const onScroll = () => {
      if (rafId !== null) return
      rafId = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 60)
        rafId = null
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <nav
      ref={navRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '20px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        transition: 'background 0.3s, border-bottom 0.3s',
        background: scrolled ? 'rgba(10,10,10,0.9)' : 'transparent',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        willChange: 'transform, opacity',
        transform: 'translateZ(0)',
      }}
    >
      <a
        href="#top"
        className="font-mono"
        style={{ color: 'var(--accent)', fontSize: 13, letterSpacing: 2, textDecoration: 'none', fontWeight: 500 }}
      >
        DK
      </a>
      <div style={{ display: 'flex', gap: 32 }}>
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            className="font-mono"
            style={{
              color: 'var(--dim)',
              fontSize: 12,
              textDecoration: 'none',
              letterSpacing: 1.5,
              textTransform: 'uppercase',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--dim)')}
          >
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
