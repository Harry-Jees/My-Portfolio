const links = [
  { href: '#about', label: 'About', number: '01' },
  { href: '#skills', label: 'Capabilities', number: '02' },
  { href: '#projects', label: 'Projects', number: '03' },
  { href: '#technology', label: 'Technology', number: '04' },
  { href: '#contact', label: 'Contact', number: '05' },
]

export function SiteNav() {
  return (
    <nav className="site-nav" aria-label="Main navigation">
      <a className="site-nav__brand" href="#top" aria-label="Harry Jees, back to top">
        <span className="site-nav__brand-mark">H</span>
      </a>
      <div className="site-nav__links">
        {links.map((link) => (
          <a className="site-nav__link" href={link.href} key={link.href}>
            <span className="site-nav__number">{link.number}</span>
            <span className="site-nav__label">{link.label}</span>
          </a>
        ))}
      </div>
    </nav>
  )
}
