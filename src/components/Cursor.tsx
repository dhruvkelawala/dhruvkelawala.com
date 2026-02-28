import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const followerRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number | null>(null)
  const latest = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const cursor = cursorRef.current
    const follower = followerRef.current
    if (!cursor || !follower) return

    // Smoother, faster following
    const cursorX = gsap.quickTo(cursor, 'x', { duration: 0.08, ease: 'power2.out' })
    const cursorY = gsap.quickTo(cursor, 'y', { duration: 0.08, ease: 'power2.out' })
    const followerX = gsap.quickTo(follower, 'x', { duration: 0.25, ease: 'power3.out' })
    const followerY = gsap.quickTo(follower, 'y', { duration: 0.25, ease: 'power3.out' })

    const update = () => {
      cursorX(latest.current.x)
      cursorY(latest.current.y)
      followerX(latest.current.x)
      followerY(latest.current.y)
      rafRef.current = null
    }

    const onMove = (e: MouseEvent) => {
      latest.current.x = e.clientX
      latest.current.y = e.clientY

      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(update)
      }
    }

    const onEnterLink = () => {
      gsap.to(cursor, { scale: 2.5, duration: 0.2 })
      gsap.to(follower, { scale: 1.8, borderColor: 'var(--color-accent)', duration: 0.2 })
    }

    const onLeaveLink = () => {
      gsap.to(cursor, { scale: 1, duration: 0.2 })
      gsap.to(follower, { scale: 1, borderColor: 'rgba(0,255,136,0.4)', duration: 0.2 })
    }

    document.addEventListener('mousemove', onMove, { passive: true })

    const links = Array.from(document.querySelectorAll('a, button, [data-cursor-hover]'))
    links.forEach((el) => {
      el.addEventListener('mouseenter', onEnterLink)
      el.addEventListener('mouseleave', onLeaveLink)
    })

    return () => {
      document.removeEventListener('mousemove', onMove)
      links.forEach((el) => {
        el.removeEventListener('mouseenter', onEnterLink)
        el.removeEventListener('mouseleave', onLeaveLink)
      })
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-accent pointer-events-none z-[99999] will-change-transform mix-blend-difference"
        style={{ transform: 'translate3d(-50%, -50%, 0)' }}
      />
      <div
        ref={followerRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-accent/40 pointer-events-none z-[99998] will-change-transform"
        style={{ transform: 'translate3d(-50%, -50%, 0)' }}
      />
    </>
  )
}
