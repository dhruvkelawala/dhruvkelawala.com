/** @jsxRuntime automatic */
import { useEffect, useState, type ReactNode } from 'react'
import { beds, email, introduction, socials } from './content/site'
import Trial from './garden/Trial'
import Icon from './Icons'

function WorkNav() {
  const [current, setCurrent] = useState('')
  useEffect(() => {
    const sections = beds.map(({ id }) => document.getElementById(id)!).reverse()
    function update() {
      // On a tall screen the last section can run out of room to reach the top.
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
      const readingLine = window.innerHeight * .36
      const active = atEnd ? sections[0] : sections.find(section => section.getBoundingClientRect().top <= readingLine)
      setCurrent(active?.id ?? '')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return (
    <nav aria-label="Work">
      {beds.map(({ id, title }) => (
        <a key={id} href={'#' + id} aria-current={current === id ? 'location' : undefined}>{title}</a>
      ))}
      <a href="#top" aria-label="Back to top"><Icon name="back" /></a>
    </nav>
  )
}

export default function Portfolio({ garden, offline }: { garden?: ReactNode, offline?: boolean }) {
  const plain = !garden
  return (
    <div className={plain ? 'plain' : 'experience'} id="top">
      <a className="skip" href="#work">Skip to work</a>
      <header>
        <a href="#top" className="brand"><img src="/garden/flower.png" alt="" />Dhruv Kelawala</a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
          {!offline && <a className="view" href={plain ? '?view=garden' : '?view=plain'}>
            {plain ? <img alt="" src="/garden/seed.png" /> : <Icon name="list" />}
            {plain ? 'Garden' : 'Plain view'}
          </a>}
        </nav>
      </header>
      <main>
        {plain ? (
          <section className="plain-intro">
            <h1>AI Gardener</h1>
            <p>I'm Dhruv, a product engineer in London. {introduction}</p>
            <a href={'mailto:' + email}>{email} <Icon name="link" /></a>
          </section>
        ) : garden}
        <div id="work" tabIndex={-1}>
          <WorkNav />
          {beds.map(({ id, title, intro, projects }, index) => (
            <section key={id} id={id} className="bed">
              <div className="bed-intro">
                {!plain && <img loading="lazy" src={`/garden/${id}.png`} alt="" />}
                <h2>{title}</h2>
                <p>{intro}</p>
                {!plain && <Trial index={index} />}
              </div>
              <ul>
                {projects.map(({ name, description, link }) => (
                  <li key={name}>
                    <h3>{link ? <a href={link}>{name} <Icon name="link" /></a> : name}</h3>
                    <p>{description}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <footer id="contact">
        <div>
          <h2>Get in touch</h2>
          <p>I’m a product engineer in London. If you’re building tools for agents, I’d like to hear what keeps going wrong.</p>
          <a className="email" href={'mailto:' + email}>{email} <Icon name="link" /></a>
          <nav aria-label="Elsewhere">{socials.map(([label, href]) => <a href={href} key={href}>{label} <Icon name="link" /></a>)}</nav>
          <div className="credits">
            <span>© 2026 Dhruv Kelawala · 9 tattoos, 1 needy cat</span>
            <span>Garden inspired by <a href="https://x.com/poteto/status/2090546476464451907">Lauren Tan (@poteto)</a></span>
          </div>
        </div>
      </footer>
    </div>
  )
}
