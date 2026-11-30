import { useRef, useState } from 'react'

const links = [
  { href: '#about', label: 'About', number: '01' },
  { href: '#skills', label: 'Capabilities', number: '02' },
  { href: '#projects', label: 'Projects', number: '03' },
  { href: '#technology', label: 'Technology', number: '04' },
  { href: '#contact', label: 'Contact', number: '05' },
]

export function SiteNav() {
  const [expanded, setExpanded] = useState(false)
  const navRef = useRef(null)

  const closeWhenFocusLeaves = (event) => {
    if (!navRef.current?.contains(event.relatedTarget)) setExpanded(false)
  }

  return (
    <nav
      ref={navRef}
      className={expanded ? 'site-nav is-expanded' : 'site-nav'}
      aria-label="Main navigation"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      onFocusCapture={() => setExpanded(true)}
      onBlurCapture={closeWhenFocusLeaves}
    >
      <button
        className="site-nav__brand"
        type="button"
        aria-label={expanded ? 'Collapse navigation' : 'Expand navigation'}
        aria-expanded={expanded}
        onClick={(event) => {
          const next = !expanded
          setExpanded(next)
          if (!next) event.currentTarget.blur()
        }}
      >
        <span className="site-nav__brand-mark">H</span>
        <span className="visually-hidden">Toggle navigation</span>
      </button>
      <div className="site-nav__links">
        {links.map((link) => (
          <a
            className="site-nav__link"
            href={link.href}
            key={link.href}
            onClick={(event) => {
              setExpanded(false)
              event.currentTarget.blur()
            }}
          >
            <span className="site-nav__number">{link.number}</span>
            <span className="site-nav__label">{link.label}</span>
          </a>
        ))}
      </div>
    </nav>
  )
}
