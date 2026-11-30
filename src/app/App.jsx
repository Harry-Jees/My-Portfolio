import { AnimationFoundation } from './foundation/AnimationFoundation.jsx'
import { SceneWayfinder } from './SceneWayfinder.jsx'
import { SceneDepth } from './SceneDepth.jsx'
import { Hero } from '../sections/Hero/Hero.jsx'
import { About } from '../sections/About/About.jsx'
import { Skills } from '../sections/Skills/Skills.jsx'
import { Projects } from '../sections/Projects/Projects.jsx'
import { YouthKorp } from '../sections/YouthKorp/YouthKorp.jsx'
import { Journey } from '../sections/Journey/Journey.jsx'
import { Knowledge } from '../sections/Knowledge/Knowledge.jsx'
import { Contact } from '../sections/Contact/Contact.jsx'

function App() {
  return (
    <AnimationFoundation>
      <SceneWayfinder />
      <SceneDepth />
      <main id="main-content" tabIndex={-1} className="app-shell" aria-label="Harry Jees portfolio">
        <div id="hero" className="scene scene--arrival"><Hero /></div>
        <div id="about" className="scene scene--about"><About /></div>
        <div id="skills" className="scene scene--skills"><Skills /></div>
        <div id="projects" className="scene scene--projects"><Projects /></div>
        <div id="youth-korp" className="scene scene--community"><YouthKorp /></div>
        <div id="journey" className="scene scene--journey"><Journey /></div>
        <div id="knowledge" className="scene scene--knowledge"><Knowledge /></div>
        <div id="contact" className="scene scene--contact"><Contact /></div>
      </main>
    </AnimationFoundation>
  )
}

export default App
