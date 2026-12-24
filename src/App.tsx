import { useEffect } from 'react'
import { About } from './components/About'
import { Audiences } from './components/Audiences'
import { Benefits } from './components/Benefits'
import { Closing } from './components/Closing'
import { Faq } from './components/Faq'
import { Features } from './components/Features'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { Navbar } from './components/Navbar'
import { useReveal } from './hooks/useReveal'

export function App() {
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
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Features />
        <HowItWorks />
        <Audiences />
        <Benefits />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </>
  )
}
