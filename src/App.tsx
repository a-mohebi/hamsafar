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

  return (
    <>
      <a className="skip-link" href="#main">
        پرش به محتوای اصلی
      </a>
      <Navbar />
      <main id="main">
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
