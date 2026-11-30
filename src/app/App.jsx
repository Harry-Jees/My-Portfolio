import { useEffect } from 'react'
import { SiteNav } from '../components/SiteNav.jsx'
import { EtherCompanion } from '../components/EtherCompanion.jsx'
import { Hero } from '../sections/Hero/Hero.jsx'
import { About } from '../sections/About/About.jsx'
import { Skills } from '../sections/Skills/Skills.jsx'
import { Projects } from '../sections/Projects/Projects.jsx'
import { TechnologyGlobe } from '../sections/TechnologyGlobe/TechnologyGlobe.jsx'
import { Contact } from '../sections/Contact/Contact.jsx'

function App() {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        currentObserver.unobserve(entry.target)
      })
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -8% 0px',
    })

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteNav />
      <main id="main-content" className="app-shell">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <TechnologyGlobe />
        <Contact />
      </main>
      <EtherCompanion />
    </>
  )
}

export default App
