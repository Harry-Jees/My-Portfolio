import { useEffect, useRef, useState } from 'react'

const projects = [
  { id:'teddy', number:'01', title:'Teddy Bud', type:'A companion with a familiar feeling.', description:'A comforting, adaptable companion experience shaped around modern stress, personal expression and privacy.', note:'PRODUCT / COMPANION EXPERIENCE', status:'Product', stack:['React','Cloudflare Workers','Product design'], href:'https://github.com/Harry-Jees/Teddy-Bud', action:'Explore repository' },
  { id:'ether', number:'02', title:'ETHER', type:'A system that connects thought to action.', description:'A personal intelligent agent concept focused on connecting knowledge, tools and purposeful actions through one coherent system.', note:'PERSONAL INTELLIGENT AGENT', status:'In development', stack:['Agent architecture','Knowledge systems','Automation'] },
  { id:'titan', number:'03', title:'Titan', type:'Research that keeps moving.', description:'An autonomous agent project exploring structured research, knowledge retrieval and long-running task execution.', note:'AUTONOMOUS AGENT', status:'In development', stack:['Python','RAG','Agent workflows'], href:'https://github.com/Harry-Jees/Titan', action:'Explore repository' },
  { id:'cudl', number:'04', title:'CUDL', type:'One language. Many expressions.', description:'A shared design language intended to help applications express coherent interfaces across platforms.', note:'CREATIVE UNIFIED DESIGN LANGUAGE', status:'In development', stack:['Design systems','Declarative UI','Cross-platform'], href:'https://github.com/Harry-Jees/CUDL', action:'Explore repository' },
  { id:'youth', number:'05', title:'Youth Korp', type:'Ideas become better when built together.', description:'A student-focused project incubation community built around helping ideas move towards real products through learning and collaboration.', note:'COMMUNITY / INCUBATION', status:'Community project', stack:['Community','Product incubation','Collaboration'] },
]

function ProjectVisual({ project }) {
  return (
    <div className={'work-visual work-visual--' + project.id} aria-hidden="true">
      <div className="work-visual__grain" />
      {project.id === 'teddy' && <div className="teddy-scene"><div className="teddy-scene__halo" /><div className="teddy-scene__head"><i /><i /><b /></div><div className="teddy-scene__body" /><span className="teddy-scene__spark teddy-scene__spark--a">✳</span><span className="teddy-scene__spark teddy-scene__spark--b">✳</span></div>}
      {project.id === 'ether' && <div className="ether-scene"><div className="ether-scene__ring ether-scene__ring--a" /><div className="ether-scene__ring ether-scene__ring--b" /><div className="ether-scene__core"><span>ETHER</span><i /><i /></div><b className="ether-scene__node ether-scene__node--a">MEMORY</b><b className="ether-scene__node ether-scene__node--b">TOOLS</b><b className="ether-scene__node ether-scene__node--c">INTENT</b></div>}
      {project.id === 'titan' && <div className="titan-scene"><div className="titan-scene__beam" /><div className="titan-scene__monolith"><i /><i /><i /></div><div className="titan-scene__data">RESEARCH<br/>→ RETRIEVAL<br/>→ ACTION</div><span className="titan-scene__index">T / 03</span></div>}
      {project.id === 'cudl' && <div className="cudl-scene"><div className="cudl-scene__tile cudl-scene__tile--one">Aa</div><div className="cudl-scene__tile cudl-scene__tile--two">◒</div><div className="cudl-scene__tile cudl-scene__tile--three">▦</div><div className="cudl-scene__orbit" /><span className="cudl-scene__caption">ONE LANGUAGE<br/>MANY PLATFORMS</span></div>}
      {project.id === 'youth' && <div className="youth-scene"><div className="youth-scene__sun" /><div className="youth-scene__path youth-scene__path--one" /><div className="youth-scene__path youth-scene__path--two" /><div className="youth-scene__seed youth-scene__seed--one" /><div className="youth-scene__seed youth-scene__seed--two" /><div className="youth-scene__seed youth-scene__seed--three" /><span>GROW TOGETHER</span></div>}
      <span className="work-visual__serial">HJ / {project.number}</span>
      <span className="work-visual__caption">{project.note}</span>
    </div>
  )
}

export function Projects() {
  const [active, setActive] = useState(0)
  const cardsRef = useRef([])
  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean)
    if (!('IntersectionObserver' in window)) return undefined
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(Number(entry.target.dataset.index))
      })
    }, { rootMargin: '-38% 0px -38% 0px', threshold: 0 })
    cards.forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  }, [])
  const current = projects[active]
  return (
    <section className="section projects-section theme-light" id="projects" aria-labelledby="projects-title">
      <div className="section-shell section-shell--wide">
        <header className="works-heading" data-reveal>
          <div><p className="eyebrow eyebrow--dark">Selected work / 2026</p><h2 id="projects-title">Things I <span>build.</span></h2></div>
          <p className="works-heading__note">Different questions.<br/>Different ways of making.</p>
        </header>
        <div className="works-story">
          <aside className="works-story__aside" aria-label="Currently highlighted project">
            <div className="works-story__sticky">
              <div className="works-story__counter"><span>NOW VIEWING</span><strong>0{active + 1}<i />05</strong></div>
              <div className="works-story__visual" key={current.id}><ProjectVisual project={current} /></div>
              <div className="works-story__current" key={current.id + '-copy'}>
                <p>{current.note}</p><h3>{current.title}</h3><span>{current.type}</span>
              </div>
              <div className="works-story__progress" aria-hidden="true"><i style={{ transform: 'scaleY(' + ((active + 1) / projects.length) + ')' }} /></div>
            </div>
          </aside>
          <div className="works-story__list">
            {projects.map((project, index) => (
              <article className={'work-chapter' + (active === index ? ' is-active' : '')} key={project.id} data-index={index} ref={(node) => { cardsRef.current[index] = node }}>
                <div className="work-chapter__top"><span>{project.number} / 05</span><span>{project.status}</span></div>
                <div className="work-chapter__mobile-visual"><ProjectVisual project={project} /></div>
                <p className="work-chapter__category">{project.note}</p>
                <h3>{project.title}<span>↗</span></h3>
                <p className="work-chapter__type">{project.type}</p>
                <p className="work-chapter__description">{project.description}</p>
                <div className="work-chapter__tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <div className="work-chapter__bottom"><span className="work-chapter__status"><i />{project.status}</span>{project.href ? <a href={project.href} target="_blank" rel="noreferrer">{project.action} <b>↗</b></a> : <span className="work-chapter__quiet">Taking shape</span>}</div>
              </article>
            ))}
          </div>
        </div>
        <footer className="works-story__footer"><span>SCROLL TO EXPLORE</span><span>INDEPENDENT IDEAS / BUILT WITH INTENT</span></footer>
      </div>
    </section>
  )
}
