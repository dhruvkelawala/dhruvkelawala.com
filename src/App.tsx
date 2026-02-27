import { useEffect } from 'react'
import Cursor from './components/Cursor'
import Hero from './components/Hero'
import Terminal from './components/Terminal'
import Work from './components/Work'
import Constellation from './components/Constellation'
import Stats from './components/Stats'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Nav from './components/Nav'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function App() {
  useEffect(() => {
    // Fade-in sections on scroll
    const sections = document.querySelectorAll('.reveal-section')
    sections.forEach((section) => {
      gsap.fromTo(
        section,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            once: true,
          },
        }
      )
    })
  }, [])

  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Terminal />
        <Work />
        <Constellation />
        <Stats />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
