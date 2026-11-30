const links = [
  { label: 'Email', value: 'harryjees@gmail.com', href: 'mailto:harryjees@gmail.com', detail: 'For conversations and opportunities', icon: 'https://cdn.simpleicons.org/gmail/EA4335' },
  { label: 'GitHub', value: 'Harry-Jees', href: 'https://github.com/Harry-Jees', detail: 'Code, experiments and projects', icon: 'https://cdn.simpleicons.org/github/181717', external: true },
  { label: 'LinkedIn', value: 'Harry Jees', href: 'https://www.linkedin.com/in/harry-jees', detail: 'Professional updates and connections', icon: 'https://cdn.simpleicons.org/linkedin/0A66C2', external: true },
  { label: 'DEV Community', value: '@harry_jees', href: 'https://dev.to/harry_jees', detail: 'Build notes, experiments and learning', icon: 'https://cdn.simpleicons.org/devdotto/FFFFFF', external: true },
]

export function Contact() {
  return (
    <section className="section contact-section theme-light" id="contact" aria-labelledby="contact-title">
      <div className="section-shell">
        <div className="contact-topline" data-reveal>
          <p className="eyebrow eyebrow--dark">Have something in mind?</p>
          <span className="contact-status"><i /> Open to thoughtful conversations</span>
        </div>
        <div className="contact-main" data-reveal="soft">
          <div>
            <h2 id="contact-title">Let's make<br /><span>something matter.</span></h2>
            <p className="section-lead section-lead--dark">Have an idea, a problem worth solving, or a project to build? Reach out—or explore the code, product notes and build stories across my platforms.</p>
          </div>
          <div className="contact-links">
            {links.map((link, index) => (
              <a className="contact-link" href={link.href} key={link.label} target={link.external ? '_blank' : undefined} rel={link.external ? 'noreferrer' : undefined}>
                <span className="contact-link__number">0{index + 1}</span>
                {link.icon && <img className="contact-link__icon" src={link.icon} alt="" loading="lazy" />}
                <span className="contact-link__content">
                  <span className="contact-link__label">{link.label}</span>
                  <strong>{link.value}</strong>
                  <small>{link.detail}</small>
                </span>
                <span className="contact-link__arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
        <footer className="site-footer" data-reveal="soft">
          <a href="#top" className="site-footer__signature">Harry Jees<span>.</span></a>
          <p>Designed with intent. Built with curiosity.</p>
          <span>© {new Date().getFullYear()} Harry Jees</span>
        </footer>
      </div>
    </section>
  )
}
