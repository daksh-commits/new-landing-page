import { MessageCircle } from 'lucide-react'
import Reveal from './Reveal'

export default function FinalCta() {
  return (
    <section id="start" className="relative px-6 py-28 md:py-32 overflow-hidden">
      <Reveal>
        <div className="relative max-w-3xl mx-auto text-center">
          <div className="glass rounded-[2.5rem] px-8 py-14 md:px-16 md:py-20">
            <h2 className="font-display text-5xl md:text-7xl lg:text-8xl text-gray-900 tracking-tight mb-6 leading-[0.98]">
              I&apos;m ready for my first day at work.
            </h2>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-xl mx-auto mb-10">
              $200/mo. No contracts. Cancel anytime. You text me on WhatsApp. I handle the rest.
            </p>
            <a
              href="#start"
              className="btn-pink inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-medium"
            >
              <MessageCircle size={20} />
              Hire Me Now
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
