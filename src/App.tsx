import { lazy, Suspense, useEffect, useState } from 'react'
import SmoothScroll from './lib/smooth-scroll'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import MeetJasmyn from './components/MeetJasmyn'
import Comparison from './components/Comparison'
import Services from './components/Services'
import HowItWorks from './components/HowItWorks'
import Identity from './components/Identity'
import StatsBand from './components/StatsBand'
import Audiences from './components/Audiences'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import Faq from './components/Faq'
import FinalCta from './components/FinalCta'
import Footer from './components/Footer'

// The only import path to three/@react-three/fiber — Vite splits it into a
// separate chunk that never loads on mobile or under reduced motion.
const PetalField = lazy(() => import('./components/PetalField'))

/**
 * Gate for the 3D petal layer: no reduced-motion AND the page has gone idle
 * (or the user started scrolling) — so the three.js chunk never competes with
 * the hero video download. Runs on all screen sizes; the petal field scales
 * itself to the viewport.
 */
function usePetalsEnabled() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let armed = false

    const update = () => setEnabled(armed && !reduced.matches)

    const arm = () => {
      armed = true
      update()
    }

    let idleId: number | undefined
    let timeoutId: number | undefined
    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(arm, { timeout: 4000 })
    } else {
      timeoutId = window.setTimeout(arm, 3000)
    }
    window.addEventListener('scroll', arm, { once: true, passive: true })
    reduced.addEventListener('change', update)

    return () => {
      if (idleId !== undefined) window.cancelIdleCallback?.(idleId)
      if (timeoutId !== undefined) clearTimeout(timeoutId)
      window.removeEventListener('scroll', arm)
      reduced.removeEventListener('change', update)
    }
  }, [])

  return enabled
}

function App() {
  const petalsEnabled = usePetalsEnabled()

  return (
    <div className="relative bg-white text-gray-900 min-h-screen">
      <SmoothScroll />

      {/* Fine film-grain overlay for a premium, less-flat surface */}
      <div className="noise-overlay" aria-hidden />

      <Navbar />
      <Hero />

      {/* Floating 3D jasmine petals — fixed canvas behind the post-hero content.
          Must stay a direct child of this root div (no filter/transform ancestors). */}
      {petalsEnabled && (
        <Suspense fallback={null}>
          <PetalField />
        </Suspense>
      )}

      {/* Post-hero scope: Instrument Sans typography + glass design system.
          The hero above keeps its own fonts and stays untouched. */}
      <div className="post-hero relative">
        <TrustBar />
        <MeetJasmyn />
        <Comparison />
        <Services />
        <HowItWorks />
        <Identity />
        <StatsBand />
        <Audiences />
        <Testimonials />
        <Pricing />
        <Faq />
        <FinalCta />
        <Footer />
      </div>
    </div>
  )
}

export default App
