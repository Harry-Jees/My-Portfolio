import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  { id:'teddy', number:'01', title:'Teddy Bud', category:'COMPANION / PRODUCT', description:'A private, supportive companion for everyday conversations, personal reflection and emotional breathing room. Built around a warm Cozy UI and device-first privacy.', status:'PRODUCT', tone:'warm', mark:'teddy bud', detail:'A little room to breathe.', href:'https://teddybud.vercel.app/', link:'Visit product', repo:'https://github.com/Harry-Jees/Teddy-Bud', story:'https://dev.to/harry_jees/building-teddy-bud-a-students-journey-into-ai-agentic-development-and-product-building-4h74' },
  { id:'ether', number:'02', title:'ETHER', category:'PERSONAL INTELLIGENT AGENT', description:'A personal, always-on agent concept exploring persistent context, proactive research, connected tools and purposeful action.', status:'IN DEVELOPMENT', tone:'blue', mark:'E', detail:'Intelligence, orchestrated.', },
  { id:'titan', number:'03', title:'Titan', category:'AUTONOMOUS AGENT', description:'A Cloudflare-based autonomous research system combining source-attributed knowledge, hybrid retrieval, persistent memory and guarded tool execution.', status:'IN DEVELOPMENT', tone:'steel', mark:'TITAN', detail:'Research into action.', href:'https://github.com/Harry-Jees/Titan', link:'Explore repository' },
  { id:'cudl', number:'04', title:'CUDL', category:'CREATIVE UNIFIED DESIGN LANGUAGE', description:'Creative Unified Design Language: a cross-platform design language for expressing coherent interfaces through one portable specification.', status:'IN DEVELOPMENT', tone:'green', mark:'Aa', detail:'One language. Many expressions.', href:'https://github.com/Harry-Jees/CUDL', link:'Explore repository' },
  { id:'youth', number:'05', title:'Youth Korp', category:'COMMUNITY / INCUBATION', description:'A student-led innovation and project incubation community, built to help students move from curiosity and early ideas towards collaborative projects.', status:'COMMUNITY PROJECT', tone:'paper', mark:'YK', detail:'Ideas grow together.' },
]

function ProjectArtwork({ project }) {
  const icon = (slug, color) => `https://cdn.simpleicons.org/${slug}/${color}`
  return (
    <div className={'cinematic-art cinematic-art--' + project.tone} aria-hidden="true">
      <div className="cinematic-art__index">HJ — {project.number} / 05</div>
      <div className="cinematic-art__caption">{project.category}</div>
      {project.id === 'teddy' && (
        <div className="project-asset project-asset--teddy">
          <img src="https://raw.githubusercontent.com/Harry-Jees/Teddy-Bud/main/client/assets/teddy-bud-logo.png" alt="" loading="lazy" />
          <span>COZY UI / PRIVATE COMPANION</span>
        </div>
      )}
      {project.id === 'ether' && (
        <div className="project-asset project-asset--identity">
          <span className="project-asset__word">ETHER</span>
          <p>PERSONAL INTELLIGENCE · CONTEXT · ACTION</p>
          <div className="project-asset__brands">
            <img src={icon('openai', 'FFFFFF')} alt="" loading="lazy" />
            <img src={icon('cloudflare', 'F38020')} alt="" loading="lazy" />
            <img src={icon('github', 'FFFFFF')} alt="" loading="lazy" />
          </div>
        </div>
      )}
      {project.id === 'titan' && (
        <div className="project-asset project-asset--identity">
          <span className="project-asset__word">TITAN</span>
          <p>AUTONOMOUS RESEARCH SYSTEM</p>
          <div className="project-asset__brands">
            <img src={icon('python', '3776AB')} alt="" loading="lazy" />
            <img src={icon('cloudflare', 'F38020')} alt="" loading="lazy" />
            <img src={icon('github', 'FFFFFF')} alt="" loading="lazy" />
          </div>
        </div>
      )}
      {project.id === 'cudl' && (
        <div className="project-asset project-asset--identity">
          <span className="project-asset__word">CUDL</span>
          <p>CREATIVE UNIFIED DESIGN LANGUAGE</p>
          <div className="project-asset__brands">
            <img src={icon('javascript', 'F7DF1E')} alt="" loading="lazy" />
            <img src={icon('python', '3776AB')} alt="" loading="lazy" />
            <img src={icon('react', '61DAFB')} alt="" loading="lazy" />
          </div>
        </div>
      )}
      {project.id === 'youth' && (
        <div className="project-asset project-asset--youth">
          <img src="/yklogo.avif" alt="" loading="lazy" />
          <span>COMMUNITY · IDEAS · COLLABORATION</span>
        </div>
      )}
    </div>
  )
}

export function Projects() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const progressRef = useRef(null)
  const countRef = useRef(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return undefined

    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray('.cinematic-project', track)
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 72)
        const horizontal = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => '+=' + distance(),
            pin: true,
            scrub: 0.85,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressRef.current) gsap.set(progressRef.current, { scaleX: self.progress })
              if (countRef.current) countRef.current.textContent = String(Math.min(5, Math.floor(self.progress * 5) + 1)).padStart(2, '0')
            },
          },
        })

        cards.forEach((card) => {
          const art = card.querySelector('.cinematic-art')
          const copy = card.querySelector('.cinematic-project__copy')
          const title = card.querySelector('.cinematic-project__title')
          gsap.fromTo(art, { scale: 1.13, yPercent: 4 }, {
            scale: 1, yPercent: -4, ease: 'none',
            scrollTrigger: { trigger: card, containerAnimation: horizontal, start: 'left 95%', end: 'right 5%', scrub: true },
          })
          gsap.fromTo([copy, title], { y: 46, autoAlpha: 0 }, {
            y: 0, autoAlpha: 1, stagger: 0.08, ease: 'power2.out',
            scrollTrigger: { trigger: card, containerAnimation: horizontal, start: 'left 72%', end: 'left 38%', scrub: 0.65 },
          })
        })
      })

      mm.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray('.cinematic-project', track)
        cards.forEach((card) => {
          const art = card.querySelector('.cinematic-art')
          gsap.from(card, {
            y: 36, autoAlpha: 0, duration: 0.85, ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 84%', once: true },
          })
          gsap.fromTo(art, { yPercent: -7, scale: 1.07 }, {
            yPercent: 7, scale: 1, ease: 'none',
            scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: 0.75, invalidateOnRefresh: true },
          })
        })
      })

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.cinematic-project, .cinematic-art', { clearProps: 'transform,opacity,visibility' })
      })

      gsap.from('.cinematic-works__heading > *', {
        y: 34, autoAlpha: 0, duration: 1, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 76%', once: true },
      })
    }, section)

    return () => {
      mm.revert()
      ctx.revert()
    }
  }, [])

  return (
    <section ref={sectionRef} className="section projects-section cinematic-works theme-light" id="projects" aria-labelledby="projects-title">
      <div className="cinematic-works__inner">
        <header className="cinematic-works__heading">
          <div><p className="eyebrow eyebrow--dark">Selected work / 2026</p><h2 id="projects-title">Made with <span>intent.</span></h2></div>
          <p className="cinematic-works__intro">A collection of systems, products<br/>and ideas in motion.</p>
          <div className="cinematic-works__counter"><span>PROJECT</span><strong ref={countRef}>01</strong><i> / 05</i></div>
        </header>
        <div className="cinematic-works__track-window">
          <div className="cinematic-works__track" ref={trackRef}>
            {projects.map((project) => (
              <article className={'cinematic-project cinematic-project--' + project.tone} key={project.id}>
                <div className="cinematic-project__visual"><ProjectArtwork project={project} /><div className="cinematic-project__visual-title">{project.mark}</div></div>
                <div className="cinematic-project__meta">
                  <div className="cinematic-project__copy"><p>{project.category}</p><h3 className="cinematic-project__title">{project.title}</h3><span>{project.detail}</span></div>
                  <div className="cinematic-project__description"><p>{project.description}</p><div><span className="cinematic-project__status"><i/>{project.status}</span>{project.href && <a href={project.href} target="_blank" rel="noreferrer">{project.link}<b>↗</b></a>}{project.repo && <a href={project.repo} target="_blank" rel="noreferrer">Source<b>↗</b></a>}{project.story && <a href={project.story} target="_blank" rel="noreferrer">Build story<b>↗</b></a>}</div></div>
                </div>
              </article>
            ))}
          </div>
        </div>
        <footer className="cinematic-works__footer"><span>SCROLL TO MOVE THROUGH THE WORK</span><div className="cinematic-works__progress"><i ref={progressRef}/></div><span>INDEPENDENTLY CONCEIVED & BUILT</span></footer>
      </div>
    </section>
  )
}
