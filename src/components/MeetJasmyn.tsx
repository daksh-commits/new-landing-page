import { Instagram, Mail, Megaphone, MessageCircle, ShoppingBag } from 'lucide-react'
import Reveal from './Reveal'

export default function MeetJasmyn() {
  return (
    <section id="meet" className="relative overflow-hidden px-6 py-28 md:py-36 text-center">
      <div className="relative z-10 max-w-5xl mx-auto">
        <Reveal>
          <p className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.25em] text-fuchsia-600 mb-5">
            Meet your new hire
          </p>
        </Reveal>

        <Reveal delay={90}>
          <h2 className="font-display text-5xl md:text-6xl lg:text-8xl text-gray-900 tracking-tight leading-[0.98]">
            This is <span className="italic text-gradient">Jasmyn</span>.
          </h2>
        </Reveal>

        <Reveal delay={180}>
          <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-600 leading-relaxed">
            She learns your brand, runs your channels, and reports back — all from a simple
            chat. No dashboards to learn, no tools to manage.
          </p>
        </Reveal>

        {/* Centerpiece portrait with orbiting tool chips */}
        <Reveal delay={270}>
          <div className="relative mx-auto mt-16 md:mt-20 w-72 md:w-80">
            {/* Portrait frame */}
            <div className="relative mx-auto w-72 h-[22rem] md:w-80 md:h-[26rem] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-gray-200/80 ring-1 ring-gray-900/5">
              <img
                src="/assets/card-2.png"
                alt="Jasmyn, your AI marketing employee"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Floating glass tool chips at orbit points (tighter on mobile) */}
            <div className="flex glass-inner rounded-2xl p-2.5 md:p-3 animate-float absolute -top-5 -left-4 md:-top-6 md:-left-10 lg:-left-16 text-fuchsia-500">
              <Instagram size={20} />
            </div>
            <div className="flex glass-inner rounded-2xl p-2.5 md:p-3 animate-float-slow absolute -top-4 -right-4 md:-right-10 lg:-right-16 text-fuchsia-500">
              <Mail size={20} />
            </div>
            <div className="flex glass-inner rounded-2xl p-2.5 md:p-3 animate-float-slow absolute top-1/2 -translate-y-1/2 -left-8 md:-left-14 lg:-left-24 text-fuchsia-500">
              <Megaphone size={20} />
            </div>
            <div className="flex glass-inner rounded-2xl p-2.5 md:p-3 animate-float absolute top-1/2 -translate-y-1/2 -right-8 md:-right-14 lg:-right-24 text-fuchsia-500">
              <MessageCircle size={20} />
            </div>
            <div className="flex glass-inner rounded-2xl p-2.5 md:p-3 animate-float-slow absolute -bottom-5 md:-bottom-6 left-1/2 -translate-x-1/2 text-fuchsia-500">
              <ShoppingBag size={20} />
            </div>
          </div>
        </Reveal>

        {/* Primary CTA */}
        <Reveal delay={360}>
          <div className="mt-16 md:mt-20">
            <a
              href="#start"
              className="btn-pink rounded-full px-7 py-3.5 text-base font-medium inline-flex"
            >
              Let Me Work For You
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
