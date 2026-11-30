import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  { id:'teddy', number:'01', title:'Teddy Bud', category:'COMPANION / PRODUCT', description:'A little room to breathe. A comforting companion experience shaped around personal expression, everyday pressure and privacy.', status:'PRODUCT', tone:'warm', mark:'teddy bud', detail:'A softer kind of technology', href:'https://github.com/Harry-Jees/Teddy-Bud', link:'Explore project' },
  { id:'ether', number:'02', title:'ETHER', category:'PERSONAL INTELLIGENT AGENT', description:'An agentic system exploring the connection between knowledge, tools and purposeful action.', status:'IN DEVELOPMENT', tone:'blue', mark:'E', detail:'Intelligence, orchestrated.', },
  { id:'titan', number:'03', title:'Titan', category:'AUTONOMOUS AGENT', description:'A research-driven autonomous agent exploring structured knowledge retrieval and long-running task execution.', status:'IN DEVELOPMENT', tone:'steel', mark:'TITAN', detail:'Research into action.', href:'https://github.com/Harry-Jees/Titan', link:'Explore repository' },
  { id:'cudl', number:'04', title:'CUDL', category:'CREATIVE UNIFIED DESIGN LANGUAGE', description:'A unified design language intended to help applications express coherent interfaces across platforms.', status:'IN DEVELOPMENT', tone:'green', mark:'Aa', detail:'One language. Many expressions.', href:'https://github.com/Harry-Jees/CUDL', link:'Explore repository' },
  { id:'youth', number:'05', title:'Youth Korp', category:'COMMUNITY / INCUBATION', description:'A student-focused project incubation community helping ideas move towards real products through learning and collaboration.', status:'COMMUNITY PROJECT', tone:'paper', mark:'YK', detail:'Ideas grow together.' },
]

function ProjectArtwork({ project }) {
  return (
    <div className={'cinematic-art cinematic-art--' + project.tone} aria-hidden="true">
      <div className="cinematic-art__light" />
      <div className="cinematic-art__grid" />
      {project.id === 'teddy' && <div className="art-teddy"><div className="art-teddy__orb" /><div className="art-teddy__face"><i /><i /><b /></div><div className="art-teddy__body" /><span className="art-teddy__word">a little room<br/>to breathe.</span></div>}
      {project.id === 'ether' && <div className="art-ether"><div className="art-ether__halo art-ether__halo--one" /><div className="art-ether__halo art-ether__halo--two" /><div className="art-ether__core"><span>ETHER</span><i /><i /></div><span className="art-ether__orbit-label art-ether__orbit-label--one">MEMORY</span><span className="art-ether__orbit-label art-ether__orbit-label--two">TOOLS</span><span className="art-ether__orbit-label art-ether__orbit-label--three">INTENT</span></div>}
      {project.id === 'titan' && <div className="art-titan"><div className="art-titan__slab" /><div className="art-titan__beam" /><div className="art-titan__word">TITAN<span> / AUTONOMOUS SYSTEMS</span></div><div className="art-titan__coordinates">RESEARCH<br/>RETRIEVAL<br/>EXECUTION</div></div>}
      {project.id === 'cudl' && <div className="art-cudl"><div className="art-cudl__window"><div className="art-cudl__bar"><i/><i/><i/></div><div className="art-cudl__type">Aa</div><div className="art-cudl__swatches"><i/><i/><i/><i/></div><div className="art-cudl__lines"><i/><i/><i/></div></div><div className="art-cudl__word">DESIGN, <em>UNIFIED.</em></div></div>}
      {project.id === 'youth' && <div className="art-youth"><div className="art-youth__sun" /><div className="art-youth__orbit art-youth__orbit--one" /><div className="art-youth__orbit art-youth__orbit--two" /><div className="art-youth__monogram">YK</div><span>MAKE ROOM FOR WHAT'S NEXT</span></div>}
      <div className="cinematic-art__index">HJ — {project.number} / 05</div>
      <div className="cinematic-art__caption">{project.category}</div>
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

      mm.add('(max-width: 899px), (prefers-reduced-motion: reduce)', () => {
        gsap.from('.cinematic-project', {
          y: 42, autoAlpha: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 78%', once: true },
        })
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
                  <div className="cinematic-project__description"><p>{project.description}</p><div><span className="cinematic-project__status"><i/>{project.status}</span>{project.href && <a href={project.href} target="_blank" rel="noreferrer">{project.link}<b>↗</b></a>}</div></div>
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
