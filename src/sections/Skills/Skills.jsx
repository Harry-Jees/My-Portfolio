import { useState } from 'react'

const capabilities = [
  {
    id: 'agentic',
    number: '01',
    label: 'AI & agentic development',
    title: 'Designing software that can do more.',
    description: 'Exploring how language models, tools and structured workflows can work together inside useful applications.',
    points: ['Agent workflow design', 'LLM feature integration', 'Context and tool-driven interactions'],
  },
  {
    id: 'engineering',
    number: '02',
    label: 'Full-stack product building',
    title: 'From interface to the underlying system.',
    description: 'Connecting front-end experiences with application logic, data and the services that make a product work.',
    points: ['React interface development', 'Application architecture', 'API and backend integration'],
  },
  {
    id: 'experience',
    number: '03',
    label: 'Interface & interaction',
    title: 'Making complex things feel clear.',
    description: 'Shaping the way a product looks, responds and guides people through an experience.',
    points: ['UI/UX and interaction design', 'Motion and web experiences', '3D interface experimentation'],
  },
  {
    id: 'product',
    number: '04',
    label: 'Product thinking',
    title: 'Start with the problem worth solving.',
    description: 'Bringing structure to ideas, understanding requirements and refining a product through implementation.',
    points: ['Problem framing and requirements', 'Feature and flow planning', 'Iterative product refinement'],
  },
]

export function Skills() {
  const [active, setActive] = useState(0)
  const current = capabilities[active]

  return (
    <section className="section skills-section theme-dark" id="skills" aria-labelledby="skills-title">
      <div className="section-shell">
        <div className="section-heading section-heading--compact" data-reveal>
          <p className="eyebrow">Capabilities / what I work across</p>
          <h2 id="skills-title">A mix of <span>thinking and making.</span></h2>
          <p className="section-lead">A practical set of capabilities that connect intelligent software, full-stack development and product experience.</p>
        </div>

        <div className="capability-engine" data-reveal="soft">
          <div className="capability-list" role="tablist" aria-label="Capability areas" aria-orientation="vertical">
            {capabilities.map((item, index) => (
              <button
                className={index === active ? 'capability-tab is-active' : 'capability-tab'}
                key={item.id}
                id={'capability-tab-' + item.id}
                type="button"
                role="tab"
                aria-selected={index === active}
                aria-controls="capability-panel"
                onClick={() => setActive(index)}
              >
                <span className="capability-tab__number">{item.number}</span>
                <span>{item.label}</span>
                <span className="capability-tab__arrow" aria-hidden="true">↗</span>
              </button>
            ))}
          </div>

          <div className="capability-panel" key={current.id} id="capability-panel" role="tabpanel" aria-labelledby={'capability-tab-' + current.id}>
            <div className="capability-panel__orb" aria-hidden="true">
              <span className="capability-panel__orb-core" />
              <span className="capability-panel__orb-ring capability-panel__orb-ring--one" />
              <span className="capability-panel__orb-ring capability-panel__orb-ring--two" />
            </div>
            <p className="eyebrow capability-panel__eyebrow">Capability {current.number}</p>
            <h3>{current.title}</h3>
            <p className="capability-panel__description">{current.description}</p>
            <ul className="capability-points">
              {current.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </div>
        </div>
        <p className="skills-footnote">These are areas I actively work across and continue to develop — not proficiency scores.</p>
      </div>
    </section>
  )
}
