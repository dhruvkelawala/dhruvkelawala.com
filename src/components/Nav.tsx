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
      className={`
        fixed top-0 left-0 right-0 z-[1000] 
        py-5 px-10 flex justify-between items-center
        will-change-[transform,opacity] translate-z-0
        transition-[background,border-bottom,backdrop-filter] duration-300
        ${scrolled 
          ? 'bg-bg/90 border-b border-border backdrop-blur-[20px]' 
          : 'bg-transparent border-b border-transparent'
        }
      `}
    >
      <a
        href="#top"
        className="font-mono text-accent text-[13px] tracking-[2px] no-underline font-medium"
      >
        DK
      </a>
      <div className="flex gap-8">
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            className="font-mono text-dim text-xs no-underline tracking-[1.5px] uppercase transition-colors duration-200 hover:text-accent"
          >
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
