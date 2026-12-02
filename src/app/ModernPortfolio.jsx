import { useEffect, useRef } from 'react'
import { projects } from '../sections/Projects/projectData.js'

const capabilities = [
  { index: '01', title: 'Agentic Development', text: 'Building with AI systems, orchestration, and prompts that turn ideas into useful software.' },
  { index: '02', title: 'Loop Engineering', text: 'Moving from an early idea to a working product through requirements, development, and deployment.' },
  { index: '03', title: 'Product Development Principles', text: 'Connecting product thinking with creative problem solving so software answers a real need.' },
  { index: '04', title: 'UI/UX', text: 'Exploring front-end development, web animation, 3D presentation, and cinematic interaction.' },
]

const journey = [
  ['01', 'Observe', 'Start with the people, constraints, and the real shape of the problem.'],
  ['02', 'Frame', 'Turn the raw idea into a direction, language, and working system.'],
  ['03', 'Build', 'Prototype quickly, connect the pieces, and keep the experience human.'],
  ['04', 'Refine', 'Test the details until the product feels inevitable to use.'],
]

const knowledgeTopics = [
  ['01', 'Agentic Programming', 'Building with AI systems, agentic development, orchestration, and prompts that turn ideas into useful software.'],
  ['02', 'Loop Engineering', 'Moving from an early idea to a working product through requirements, development, deployment phases, and documentation.'],
  ['03', 'Product Development Principles', 'Connecting product thinking with creative problem solving so software answers a real need and remains grounded in people.'],
  ['04', 'UI/UX', 'Exploring front-end development, web animation, 3D presentation, and cinematic interaction to make digital experiences clear and memorable.'],
]

function useRevealMotion() {
  const rootRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    const items = [...root.querySelectorAll('[data-reveal]')]
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      items.forEach((item) => item.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' })

    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return rootRef
}

function Arrow() {
  return <span className="modern-arrow" aria-hidden="true">↗</span>
}

export function ModernPortfolio() {
  const rootRef = useRevealMotion()
  const heroRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return undefined
    const move = (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 2
      const y = (event.clientY / window.innerHeight - 0.5) * 2
      hero.style.setProperty('--pointer-x', `${x * 18}px`)
      hero.style.setProperty('--pointer-y', `${y * 14}px`)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return (
    <div ref={rootRef} className="modern-site">
      <header className="modern-header">
        <a className="modern-logo" href="#top" aria-label="Harry Jees home"><span>HJ</span><small>Harry Jees</small></a>
        <nav className="modern-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </nav>
        <span className="modern-status"><i /> Available for meaningful work</span>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section id="top" ref={heroRef} className="modern-hero" aria-labelledby="hero-title">
          <div className="modern-hero__noise" aria-hidden="true" />
          <div className="modern-hero__orb modern-hero__orb--back" aria-hidden="true" />
          <div className="modern-hero__orb modern-hero__orb--front" aria-hidden="true" />
          <div className="modern-hero__orbit modern-hero__orbit--one" aria-hidden="true" />
          <div className="modern-hero__orbit modern-hero__orbit--two" aria-hidden="true" />
          <div className="modern-hero__meta"><span>Portfolio / 2026</span><span>AI · Product · Motion</span></div>
          <div className="modern-hero__copy">
            <p className="modern-kicker" data-reveal>Software & product builder</p>
            <h1 id="hero-title" data-reveal><span>I build</span><em>things.</em></h1>
            <p className="modern-hero__lede" data-reveal>Harry Jees is a software and product builder interested in AI, agentic development, front-end development, and UI/UX.</p>
          </div>
          <div className="modern-hero__footer"><span>Scroll to explore</span><span className="modern-scroll-line" aria-hidden="true" /></div>
        </section>

        <section className="modern-intro modern-section" aria-labelledby="intro-title">
          <div className="modern-section__label" data-reveal><span>01</span><span>Point of view</span></div>
          <div className="modern-intro__content">
            <p className="modern-kicker" data-reveal>Building with curiosity</p>
            <h2 id="intro-title" data-reveal>I care about the space <span>between an idea and a thing people can use.</span></h2>
            <div className="modern-intro__aside" data-reveal><span className="modern-plus">+</span><p>AI systems<br />Product thinking<br />Interface craft</p></div>
          </div>
        </section>

        <section className="modern-marquee" aria-label="Areas of practice"><div><span>Research</span><b>✳</b><span>Systems</span><b>✳</b><span>Interfaces</span><b>✳</b><span>Experiments</span><b>✳</b></div></section>

        <section className="modern-capabilities modern-section" id="capabilities" aria-labelledby="capabilities-title">
          <div className="modern-section__label" data-reveal><span>02</span><span>Capabilities</span></div>
          <div className="modern-capabilities__top"><h2 id="capabilities-title" data-reveal>Many disciplines.<br /><i>One intention.</i></h2><p data-reveal>Useful technology should feel considered, not complicated. I bring strategy, engineering, and visual direction into the same room.</p></div>
          <div className="modern-capability-grid">{capabilities.map((item) => <article className="modern-capability" data-reveal key={item.index}><span>{item.index}</span><h3>{item.title}</h3><p>{item.text}</p><Arrow /></article>)}</div>
        </section>

        <section className="modern-work modern-section" id="work" aria-labelledby="work-title">
          <div className="modern-section__label" data-reveal><span>03</span><span>Selected work</span></div>
          <div className="modern-work__heading"><h2 id="work-title" data-reveal>Things I’ve<br /><i>made real.</i></h2><p data-reveal>Projects from my GitHub, spanning agentic AI, desktop software, creative tools, and experimental interfaces.</p></div>
          <div className="modern-project-grid">{projects.map((project, index) => <article className={`modern-project modern-project--${(index % 5) + 1}`} data-reveal key={project.id}><div className="modern-project__top"><span>{project.number}</span><span>{project.context[0]}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="modern-project__tags">{project.context.slice(1, 3).map((tag) => <span key={tag}>{tag}</span>)}</div><Arrow /></article>)}</div>
        </section>

        <section className="modern-community modern-section" aria-labelledby="community-title">
          <div className="modern-community__shape" aria-hidden="true"><span>YK</span></div>
          <div className="modern-section__label" data-reveal><span>04</span><span>Community</span></div>
          <div className="modern-community__content"><p className="modern-kicker" data-reveal>Founder of Youth Korp</p><h2 id="community-title" data-reveal>A place for<br /><i>early sparks.</i></h2><p data-reveal>A project incubation and innovation scaling community built by students for students.</p></div>
        </section>

        <section className="modern-knowledge modern-section" aria-labelledby="knowledge-title">
          <div className="modern-section__label" data-reveal><span>05</span><span>Knowledge</span></div>
          <div className="modern-knowledge__heading"><h2 id="knowledge-title" data-reveal>Ideas are better<br /><i>when shared.</i></h2><p data-reveal>I’ve had the opportunity to conduct learning sessions at Kristu Jyoti College of Management and Technology and St. Berchmans College, sharing practical insights across modern AI workflows and product building.</p></div>
          <div className="modern-knowledge__list">{knowledgeTopics.map(([index, title, text]) => <article data-reveal key={index}><span>{index}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
        </section>

        <section className="modern-process modern-section" id="process" aria-labelledby="process-title">
          <div className="modern-section__label" data-reveal><span>06</span><span>How I work</span></div>
          <div className="modern-process__heading"><h2 id="process-title" data-reveal>A loop, not a<br /><i>straight line.</i></h2></div>
          <div className="modern-process__list">{journey.map(([index, title, text]) => <article data-reveal key={index}><span>{index}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
        </section>

        <section className="modern-contact modern-section" id="contact" aria-labelledby="contact-title">
          <div className="modern-contact__glow" aria-hidden="true" /><div className="modern-section__label" data-reveal><span>07</span><span>Next move</span></div><div className="modern-contact__content"><p className="modern-kicker" data-reveal>Have a good problem?</p><h2 id="contact-title" data-reveal>Let’s make<br /><i>something meaningful.</i></h2><a className="modern-contact__email" href="mailto:harryjees@gmail.com" data-reveal>harryjees@gmail.com <Arrow /></a><div className="modern-contact__links" data-reveal><a href="tel:+919400765473">+91 9400765473</a><a href="https://github.com/Harry-Jees" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/harry-jees" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://www.instagram.com/harry_jees" target="_blank" rel="noreferrer">Instagram</a></div></div><footer className="modern-footer"><span>© 2026 Harry Jees</span><span>Built with intent</span><a href="#top">Back to top ↑</a></footer>
        </section>
      </main>
    </div>
  )
}
