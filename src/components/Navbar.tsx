import { useState, useEffect } from 'react'
import { ArrowRight } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    /* Hangs from the very top edge, centered — macOS-style "island" bar in
       frosted light glass so the hero + petals show through behind it. */
    <header className="fixed top-0 inset-x-0 z-50 flex justify-center">
      <nav
        className={`glass-strong w-full max-w-3xl rounded-b-[18px] px-2.5 py-2.5 flex items-center justify-between transition-colors duration-300 ${
          scrolled ? 'glass-strong-scrolled' : ''
        }`}
        style={{ fontFamily: "'Instrument Sans', 'Inter', sans-serif" }}
      >
        <a href="#" className="flex items-center pl-2" aria-label="Jasmyn home">
          <img src="/assets/jasmyn-web-logo.png" alt="Jasmyn" className="h-7 w-auto" />
        </a>

        <div className="hidden md:flex items-center gap-8">
          <a href="#meet" className="nav-link text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium">
            About Me
          </a>
          <a href="#work" className="nav-link text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium">
            Work
          </a>
          <a href="#testimonials" className="nav-link text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium">
            Testimonial
          </a>
        </div>

        <a href="#start" className="btn-glossy text-sm">
          Get Started
          <span className="btn-glossy-icon" aria-hidden>
            <ArrowRight size={15} strokeWidth={2.5} />
          </span>
        </a>
      </nav>
    </header>
  )
}
