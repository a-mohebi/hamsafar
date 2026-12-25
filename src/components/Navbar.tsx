import { useEffect, useRef, useState } from 'react'
import { siteContent } from '../content/site'
import { ArrowLeftIcon, CloseIcon, LogoMarkIcon, MenuIcon } from './Icons'

/** base: روی صفحات راهنما '/' است تا لینک‌های بخش‌ها به صفحه اصلی برگردند. */
export function Navbar({ base = '' }: { base?: string }) {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeHref, setActiveHref] = useState('')
  const [progress, setProgress] = useState(0)
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const { brand, nav } = siteContent

  useEffect(() => {
    // فقط لینک‌های بخش‌های همین صفحه (#...) در IntersectionObserver شرکت می‌کنند؛ لینک‌هایی مثل /guides/ صفحه جدا هستند.
    const targets = nav.links
      .filter((link) => link.href.startsWith('#'))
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

  // منوی موبایل: قفل اسکرول پس‌زمینه، بستن با Escape (بازگشت فوکوس به دکمه)، کلیک بیرون و بزرگ شدن صفحه
  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setIsOpen(false)
      toggleRef.current?.focus()
    }

    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setIsOpen(false)
    }

    const desktop = window.matchMedia('(min-width: 1061px)')
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setIsOpen(false)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    desktop.addEventListener('change', onBreakpoint)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
      desktop.removeEventListener('change', onBreakpoint)
    }
  }, [isOpen])

  return (
    <header ref={headerRef} className={`navbar${isScrolled ? ' is-scrolled' : ''}`}>
      <span className="navbar__progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </span>
      <div className="container navbar__inner">
        <a
          className="brand"
          href={base ? '/' : '#top'}
          aria-label={base ? `${brand.name}، صفحه اصلی` : `${brand.name}، بازگشت به ابتدای صفحه`}
        >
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
          ref={toggleRef}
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
            {nav.links.map((link) => {
              const isSection = link.href.startsWith('#')
              return (
                <li key={link.href}>
                  <a
                    href={isSection ? `${base}${link.href}` : link.href}
                    aria-current={isSection && activeHref === link.href ? 'true' : undefined}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
          <a
            className="button button--primary navbar__action"
            href={`${base}${nav.action.href}`}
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
