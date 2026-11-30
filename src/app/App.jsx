import { SiteNav } from '../components/SiteNav.jsx'
import { EtherCompanion } from '../components/EtherCompanion.jsx'
import { Hero } from '../sections/Hero/Hero.jsx'
import { About } from '../sections/About/About.jsx'
import { Skills } from '../sections/Skills/Skills.jsx'
import { Projects } from '../sections/Projects/Projects.jsx'
import { TechnologyGlobe } from '../sections/TechnologyGlobe/TechnologyGlobe.jsx'
import { Contact } from '../sections/Contact/Contact.jsx'

function App() {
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
