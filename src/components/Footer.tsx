import { ArrowRight, Instagram, Twitter, Globe } from 'lucide-react'

const LINKS = ['About Me', 'Work', 'Testimonial']
const LEGAL = ['Privacy Policy', 'Terms of Service', 'Cancellation & Refunds']

export default function Footer() {
  return (
    <footer className="relative pt-10">
      {/* Caption above the image */}
      <p className="text-center text-gray-500 text-sm pb-6">
        $200/mo · No contracts · Cancel anytime
      </p>

      {/* Full-bleed image */}
      <div className="relative h-[55vh] md:h-[70vh]">
        <img
          src="/assets/hero-poster.png"
          alt="Jasmyn at work"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: 'center 30%' }}
          loading="lazy"
        />
      </div>

      {/* White panel rising over the image */}
      <div className="relative -mt-20 md:-mt-28 mx-3 sm:mx-6">
        <div className="bg-white rounded-t-[2.5rem] shadow-[0_-16px_48px_-16px_rgba(17,12,46,0.1)] px-6 md:px-12 pt-12 md:pt-16 pb-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <img src="/assets/jasmyn-web-logo.png" alt="Jasmyn" className="h-8 w-auto mb-4" />
              <p className="text-gray-500 text-base md:text-lg leading-relaxed mb-6">
                Your AI marketing employee. $200/mo. All from WhatsApp.
              </p>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="rounded-full border border-gray-200 bg-white pl-4 pr-1.5 py-1.5 flex items-center gap-2 max-w-xs"
              >
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 min-w-0 bg-transparent outline-none text-gray-900 placeholder:text-gray-400 text-base"
                />
                <button
                  type="submit"
                  aria-label="Join"
                  className="btn-pink rounded-full px-4 py-2 text-sm font-medium inline-flex items-center gap-1"
                >
                  Join <ArrowRight size={14} />
                </button>
              </form>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-fuchsia-600 font-semibold text-xs uppercase tracking-[0.25em] mb-5">
                Links
              </h4>
              <ul className="space-y-3">
                {LINKS.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-700 hover:text-gray-900 text-base md:text-lg transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-fuchsia-600 font-semibold text-xs uppercase tracking-[0.25em] mb-5">
                Legal
              </h4>
              <ul className="space-y-3">
                {LEGAL.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-700 hover:text-gray-900 text-base md:text-lg transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Get Started */}
            <div className="col-span-2 md:col-span-1">
              <h4 className="text-fuchsia-600 font-semibold text-xs uppercase tracking-[0.25em] mb-5">
                Get Started
              </h4>
              <p className="text-gray-500 text-base mb-5">
                $200/mo. No contracts. Cancel anytime.
              </p>
              <a
                href="#start"
                className="btn-pink inline-flex items-center gap-2 rounded-full px-6 py-3 text-base font-medium"
              >
                Hire Me Now <ArrowRight size={16} />
              </a>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-14 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm">© 2025 Jasmyn AI. All rights reserved.</p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="text-gray-400 hover:text-gray-900 transition-colors"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="text-gray-400 hover:text-gray-900 transition-colors"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                aria-label="Website"
                className="text-gray-400 hover:text-gray-900 transition-colors"
              >
                <Globe size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
