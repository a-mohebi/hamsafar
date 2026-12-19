import { useEffect, useState } from 'react'
import { siteContent } from '../content/site'
import { ArrowLeftIcon, CloseIcon, LogoMarkIcon, MenuIcon } from './Icons'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeHref, setActiveHref] = useState('')
  const [progress, setProgress] = useState(0)
  const { brand, nav } = siteContent

  useEffect(() => {
    const targets = nav.links
      .map((link) => document.querySelector<HTMLElement>(link.href))
      .filter((target): target is HTMLElement => target !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveHref(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )

    targets.forEach((target) => observer.observe(target))

    let frame = 0
    const onScroll = () => {
      if (frame !== 0) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        const max = document.documentElement.scrollHeight - window.innerHeight
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
        setIsScrolled(window.scrollY > 16)
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      if (frame !== 0) window.cancelAnimationFrame(frame)
    }
  }, [nav.links])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  return (
    <header className={`navbar${isScrolled ? ' is-scrolled' : ''}`}>
      <span className="navbar__progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </span>
      <div className="container navbar__inner">
        <a className="brand" href="#top" aria-label={`${brand.name}، بازگشت به ابتدای صفحه`}>
          {brand.logo ? (
            <img className="brand__logo" src={brand.logo.src} alt="" />
          ) : (
            <span className="brand__mark" aria-hidden="true">
              <LogoMarkIcon />
            </span>
          )}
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

        <nav id="navbar-menu" className={`navbar__menu${isOpen ? ' is-open' : ''}`} aria-label="ناوبری اصلی">
          <ul className="navbar__links">
            {nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={activeHref === link.href ? 'true' : undefined}
                  onClick={() => setIsOpen(false)}
                >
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
            <ArrowLeftIcon className="button__icon" />
          </a>
        </nav>
      </div>
    </header>
  )
}
