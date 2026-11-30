const principles = [
  {
    number: '01',
    title: 'Think in systems',
    copy: 'Look beyond individual features. Understand how the pieces, people and decisions fit together.',
  },
  {
    number: '02',
    title: 'Build with intent',
    copy: 'Start with the problem, make deliberate choices and turn ideas into experiences people can actually use.',
  },
  {
    number: '03',
    title: 'Keep exploring',
    copy: 'Stay curious about emerging tools, new ways of working and better ways to make useful things.',
  },
]

export function About() {
  return (
    <section className="section about-section theme-light" id="about" aria-labelledby="about-title">
      <div className="section-shell">
        <div className="section-heading section-heading--split" data-reveal>
          <div>
            <p className="eyebrow eyebrow--dark">A little about me</p>
            <h2 id="about-title">Curious by nature.<br /><span>Builder by choice.</span></h2>
          </div>
          <p className="section-lead section-lead--dark">I enjoy working where technology, product thinking and creativity meet — taking a rough idea, understanding what it needs, and shaping it into something real.</p>
        </div>

        <div className="principle-grid" data-reveal>
          {principles.map((principle) => (
            <article className="principle" key={principle.number}>
              <span className="principle__number">{principle.number}</span>
              <h3>{principle.title}</h3>
              <p>{principle.copy}</p>
              <span className="principle__rule" aria-hidden="true" />
            </article>
          ))}
        </div>
        <div className="about-signature" data-reveal="soft">
          <span className="about-signature__line" />
          <p>Good ideas deserve to become useful things.</p>
        </div>
      </div>
    </section>
  )
}
