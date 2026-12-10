import { useState } from 'react'
import { siteContent } from '../content/site'
import { CloseIcon, MenuIcon } from './Icons'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { brand, nav } = siteContent

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a className="brand" href="#top">
          {brand.logo && <img className="brand__logo" src={brand.logo.src} alt="" />}
          <span className="brand__name">{brand.name}</span>
        </a>

        <button
          className="navbar__toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="navbar-menu"
          aria-label={isOpen ? 'بستن منو' : 'باز کردن منو'}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <CloseIcon /> : <MenuIcon />}
        </button>

        <nav id="navbar-menu" className={`navbar__menu${isOpen ? ' is-open' : ''}`}>
          <ul className="navbar__links">
            {nav.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setIsOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            className="button button--primary navbar__action"
            href={nav.action.href}
            onClick={() => setIsOpen(false)}
          >
            {nav.action.label}
          </a>
        </nav>
      </div>
    </header>
  )
}
