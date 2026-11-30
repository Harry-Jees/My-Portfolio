import { useState } from 'react'

const projects = [
  {
    id: 'teddy',
    number: '01',
    title: 'Teddy Bud',
    category: 'Product / Companion experience',
    status: 'Product',
    description: 'A comforting, adaptable companion experience designed around the realities of modern stress, personal expression and privacy.',
    detail: 'A product shaped by a recognisable identity, thoughtful interaction and a warm interface language.',
    stack: ['React', 'Cloudflare Workers', 'Product design'],
    href: 'https://github.com/Harry-Jees/Teddy-Bud',
    linkLabel: 'Explore the product',
  },
  {
    id: 'ether',
    number: '02',
    title: 'ETHER',
    category: 'Personal intelligent agent',
    status: 'In development',
    description: 'A personal intelligent agent concept focused on connecting knowledge, tools and purposeful actions through one coherent system.',
    detail: 'Exploring the architecture and interaction model for a capable, always-available assistant.',
    stack: ['Agent architecture', 'Knowledge systems', 'Automation'],
  },
  {
    id: 'titan',
    number: '03',
    title: 'Titan',
    category: 'Autonomous agent',
    status: 'In development',
    description: 'An autonomous agent project exploring structured research, knowledge retrieval and long-running task execution.',
    detail: 'Designed around making research and accumulated context useful for future work.',
    stack: ['Python', 'RAG', 'Agent workflows'],
    href: 'https://github.com/Harry-Jees/Titan',
    linkLabel: 'Explore repository',
  },
  {
    id: 'cudl',
    number: '04',
    title: 'CUDL',
    category: 'Creative Unified Design Language',
    status: 'In development',
    description: 'A shared design language intended to help applications express coherent interfaces across platforms.',
    detail: 'A cross-platform approach to reusable design intent and platform-aware presentation.',
    stack: ['Design systems', 'Declarative UI', 'Cross-platform'],
    href: 'https://github.com/Harry-Jees/CUDL',
    linkLabel: 'Explore repository',
  },
  {
    id: 'youth',
    number: '05',
    title: 'Youth Korp',
    category: 'Community / Incubation',
    status: 'Community project',
    description: 'A student-focused project incubation community built around helping ideas move towards real products through learning and collaboration.',
    detail: 'A community-oriented initiative connecting student creativity with building and experimentation.',
    stack: ['Community', 'Product incubation', 'Collaboration'],
  },
]

function ProjectArtwork({ type }) {
  return (
    <div className={'works-art works-art--' + type} aria-hidden="true">
      <div className="works-art__grid" />
      <div className="works-art__glow works-art__glow--one" />
      <div className="works-art__glow works-art__glow--two" />
      <div className="works-art__orbit works-art__orbit--one" />
      <div className="works-art__orbit works-art__orbit--two" />
      <div className="works-art__orbit works-art__orbit--three" />
      <div className="works-art__object">
        <i />
        <i />
        <i />
      </div>
      <span className="works-art__satellite works-art__satellite--one" />
      <span className="works-art__satellite works-art__satellite--two" />
      <span className="works-art__satellite works-art__satellite--three" />
      <span className="works-art__beam" />
    </div>
  )
}

export function Projects() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeProject = projects[activeIndex]

  const selectProject = (index) => setActiveIndex(index)
  const changeProject = (direction) => {
    setActiveIndex((current) => (current + direction + projects.length) % projects.length)
  }

  return (
    <section className="section projects-section theme-light" id="projects" aria-labelledby="projects-title">
      <div className="section-shell section-shell--wide">
        <div className="works-heading" data-reveal>
          <div>
            <p className="eyebrow eyebrow--dark">A few things in motion</p>
            <h2 id="projects-title">Selected <span>works.</span></h2>
          </div>
          <p className="works-heading__note">Independent ideas.<br />Built with intent.</p>
        </div>

        <div className="works-layout" data-reveal="soft">
          <div className={'works-stage works-stage--' + activeProject.id} key={activeProject.id}>
            <div className="works-stage__topline">
              <span>H / J — PROJECT INDEX</span>
              <span>FIELD NOTE&nbsp; {activeProject.number}</span>
            </div>
            <ProjectArtwork type={activeProject.id} />
            <div className="works-stage__watermark">{activeProject.number}</div>
            <div className="works-stage__bottomline">
              <span>{activeProject.category}</span>
              <span>2026 — ONGOING</span>
            </div>
            <span className="works-stage__crosshair works-stage__crosshair--one" />
            <span className="works-stage__crosshair works-stage__crosshair--two" />
          </div>

          <div className="works-console">
            <div className="works-index">
              <div className="works-index__heading">
                <span>Explore the work</span>
                <span>0{projects.length} PROJECTS</span>
              </div>
              <div className="works-index__list" role="group" aria-label="Select a project">
                {projects.map((project, index) => (
                  <button
                    type="button"
                    key={project.id}
                    className={'works-index__item' + (index === activeIndex ? ' is-active' : '')}
                    aria-pressed={index === activeIndex}
                    onClick={() => selectProject(index)}
                  >
                    <span className="works-index__number">{project.number}</span>
                    <span className="works-index__name">{project.title}</span>
                    <span className="works-index__state">{project.status}</span>
                    <span className="works-index__arrow" aria-hidden="true">↗</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="works-detail" key={activeProject.id} aria-live="polite">
              <div className="works-detail__eyebrow">
                <span>{activeProject.category}</span>
                <span>CASE / {activeProject.number}</span>
              </div>
              <h3>{activeProject.title}</h3>
              <p className="works-detail__description">{activeProject.description}</p>
              <p className="works-detail__context">{activeProject.detail}</p>
              <div className="works-detail__tags">
                {activeProject.stack.map((item) => <span key={item}>{item}</span>)}
              </div>
              <div className="works-detail__footer">
                <span className="works-detail__status"><i />{activeProject.status}</span>
                {activeProject.href ? (
                  <a href={activeProject.href} target="_blank" rel="noreferrer">
                    {activeProject.linkLabel} <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="works-detail__quiet">Taking shape</span>
                )}
              </div>
            </div>

            <div className="works-controls">
              <span>Navigate projects</span>
              <div>
                <button type="button" onClick={() => changeProject(-1)} aria-label="Previous project">←</button>
                <span>0{activeIndex + 1}<i />0{projects.length}</span>
                <button type="button" onClick={() => changeProject(1)} aria-label="Next project">→</button>
              </div>
            </div>
          </div>
        </div>

        <div className="works-footnote">
          <span>SELECT A PROJECT TO SHIFT THE VIEW</span>
          <span>IDEAS IN DIFFERENT STAGES OF BECOMING</span>
        </div>
      </div>
    </section>
  )
}
