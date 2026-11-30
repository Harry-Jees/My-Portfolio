import { useRef } from 'react'
import { ProjectUniverse } from '../../components/ProjectUniverse.jsx'

const projects = [
  {
    id: 'teddy',
    number: '01',
    title: 'Teddy Bud',
    category: 'Product / Companion experience',
    status: 'Product',
    description: 'A comforting, adaptable companion experience designed around the realities of modern stress, personal expression and privacy.',
    detail: 'A product built around a recognisable identity, thoughtful interaction and a warm interface language.',
    stack: ['React', 'Cloudflare Workers', 'Product design'],
    href: 'https://github.com/Harry-Jees/Teddy-Bud',
    linkLabel: 'View on GitHub',
  },
  {
    id: 'ether',
    number: '02',
    title: 'ETHER',
    category: 'Personal agent',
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
    linkLabel: 'View repository',
  },
  {
    id: 'cudl',
    number: '04',
    title: 'CUDL',
    category: 'Design language',
    status: 'In development',
    description: 'Creative Unified Design Language — a shared design language intended to help applications express coherent interfaces across platforms.',
    detail: 'A cross-platform approach to reusable design intent and platform-aware presentation.',
    stack: ['Design systems', 'Declarative UI', 'Cross-platform'],
    href: 'https://github.com/Harry-Jees/CUDL',
    linkLabel: 'View repository',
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
    <div className={'project-art project-art--' + type} aria-hidden="true">
      <span className="project-art__shape project-art__shape--one" />
      <span className="project-art__shape project-art__shape--two" />
      <span className="project-art__shape project-art__shape--three" />
      <span className="project-art__grid" />
      <span className="project-art__core" />
    </div>
  )
}

export function Projects() {
  const railRef = useRef(null)

  const moveRail = (direction) => {
    if (!railRef.current) return
    const distance = Math.min(railRef.current.clientWidth * 0.82, 620)
    railRef.current.scrollBy({ left: direction * distance, behavior: 'smooth' })
  }

  return (
    <section className="section projects-section theme-light" id="projects" aria-labelledby="projects-title">
      <div className="section-shell section-shell--wide">
        <div className="projects-heading" data-reveal>
          <div>
            <p className="eyebrow eyebrow--dark">Selected work / in progress</p>
            <h2 id="projects-title">Things I've <span>been building.</span></h2>
          </div>
          <div className="projects-controls" aria-label="Project gallery controls">
            <button type="button" onClick={() => moveRail(-1)} aria-label="Scroll projects left">←</button>
            <button type="button" onClick={() => moveRail(1)} aria-label="Scroll projects right">→</button>
          </div>
        </div>
        <p className="section-lead section-lead--dark projects-intro" data-reveal="soft">A selection of products, experiments and systems — each at a different point in its journey.</p>

        <ProjectUniverse onSelect={(index) => {
          const selected = document.getElementById('project-card-' + projects[index].id)
          selected?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
        }} />
        <div className="project-rail" data-reveal="soft" ref={railRef} tabIndex={0} aria-label="Project gallery">
          {projects.map((project) => (
            <article className="project-card" id={"project-card-" + project.id} key={project.id}>
              <div className="project-card__visual">
                <ProjectArtwork type={project.id} />
                <span className="project-card__number">{project.number}</span>
                <span className="project-card__status">{project.status}</span>
              </div>
              <div className="project-card__body">
                <p className="project-card__category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-card__description">{project.description}</p>
                <p className="project-card__detail">{project.detail}</p>
                <div className="project-tags">
                  {project.stack.map((item) => <span key={item}>{item}</span>)}
                </div>
                {project.href ? (
                  <a className="project-link" href={project.href} target="_blank" rel="noreferrer">
                    {project.linkLabel} <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="project-link project-link--quiet">More details coming as it develops</span>
                )}
              </div>
            </article>
          ))}
        </div>
        <div className="project-rail-hint"><span /> Drag or scroll to explore the project space</div>
      </div>
    </section>
  )
}
