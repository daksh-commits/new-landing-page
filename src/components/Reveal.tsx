import { useLayoutEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type RevealProps = {
  children: ReactNode
  className?: string
  /** delay in ms — use to stagger siblings */
  delay?: number
  /** vertical travel in px (default 18) */
  y?: number
  /** replay every time it enters the viewport (default false = animate once) */
  repeat?: boolean
}

/**
 * Wraps children and fades/slides them in once they scroll into view, driven
 * by GSAP ScrollTrigger (synced with Lenis via the SmoothScroll bridge).
 * Under prefers-reduced-motion the content simply stays visible.
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 18,
  repeat = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          delay: delay / 1000,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: !repeat,
            toggleActions: repeat ? 'play none none reverse' : 'play none none none',
          },
        },
      )
    }, el)

    // revert() kills the ScrollTrigger and restores inline styles, so
    // StrictMode double-mount and HMR never leave duplicates or hidden nodes.
    return () => ctx.revert()
  }, [delay, y, repeat])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
