import { useEffect } from 'react'
import { About } from './components/About'
import { Audiences } from './components/Audiences'
import { Closing } from './components/Closing'
import { Faq } from './components/Faq'
import { Features } from './components/Features'
import { Footer } from './components/Footer'
import { GuidePage } from './components/GuidePage'
import { Guides } from './components/Guides'
import { GuidesPage } from './components/GuidesPage'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { Navbar } from './components/Navbar'
import { NotFound } from './components/NotFound'
import { guidePath, guides } from './content/guides'
import { useReveal } from './hooks/useReveal'

/** path: مسیر صفحه (در مرورگر location.pathname و در پیش‌رندر مسیر هر صفحه). */
export function App({ path = '/' }: { path?: string }) {
  const isGuidesHub = path === '/guides' || path === '/guides/'
  const guide = isGuidesHub
    ? undefined
    : guides.find((item) => guidePath(item.slug) === path || guidePath(item.slug) === `${path}/`)
  const isHome = path === '/' || path === '' || path === '/index.html'
  const isNotFound = !isHome && !isGuidesHub && !guide
  const base = isHome ? '' : '/'
  useReveal()

  // اسکرول نرم فقط برای کلیک روی لینک‌های داخلی؛ جابه‌جایی با Tab بی‌درنگ می‌ماند.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]')
      const hash = anchor?.getAttribute('href')
      if (!hash || hash === '#') return

      const target = hash === '#top' ? null : document.querySelector<HTMLElement>(hash)
      if (hash !== '#top' && !target) return

      event.preventDefault()
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (hash === '#top') {
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
      } else if (target) {
        target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
        // فوکوس برای صفحه‌خوان‌ها بدون اسکرول دوباره؛ حلقه فوکوس روی هدف برنامه‌ای نمایش داده نمی‌شود.
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
        target.focus({ preventScroll: true })
      }

      history.replaceState(null, '', hash)
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        پرش به محتوای اصلی
      </a>
      <Navbar base={base} />
      <main id="main" tabIndex={-1}>
        {isNotFound ? (
          <NotFound />
        ) : isGuidesHub ? (
          <GuidesPage />
        ) : guide ? (
          <GuidePage guide={guide} />
        ) : (
          <>
            <Hero />
            <About />
            <Features />
            <HowItWorks />
            <Audiences />
            <Guides />
            <Faq />
            <Closing />
          </>
        )}
      </main>
      <Footer base={base} />
    </>
  )
}
