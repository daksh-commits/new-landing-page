import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Module scope: idempotent, StrictMode-safe.
gsap.registerPlugin(ScrollTrigger)

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Renderless component that owns the Lenis instance and bridges it to GSAP's
 * ScrollTrigger. Skips entirely under prefers-reduced-motion (native scroll,
 * instant anchor jumps). Fully tears down on unmount so React 18 StrictMode's
 * double-mount never leaves orphan tickers or listeners.
 */
export default function SmoothScroll() {
  // Lenis + GSAP ticker bridge
  useEffect(() => {
    if (prefersReducedMotion()) return

    const lenis = new Lenis({ anchors: true, lerp: 0.1 })
    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    // Re-measure trigger positions once late-loading assets settle.
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    document.fonts?.ready.then(() => ScrollTrigger.refresh())

    return () => {
      window.removeEventListener('load', onLoad)
      gsap.ticker.remove(raf)
      gsap.ticker.lagSmoothing(500, 33) // restore default
      lenis.destroy()
    }
  }, [])

  // Global parallax registry: any element with data-parallax="<speed>" gets a
  // scrubbed vertical drift relative to its section. Decorative-only.
  useEffect(() => {
    if (prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const speed = Number(el.dataset.parallax ?? 0.15)
        gsap.to(el, {
          y: () => -speed * window.innerHeight,
          ease: 'none',
          scrollTrigger: {
            trigger: el.closest('section') ?? el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
      })
    })
    return () => ctx.revert()
  }, [])

  return null
}
