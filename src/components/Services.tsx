import { Instagram, Megaphone, Mail, ArrowRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Reveal from './Reveal'

type Service = {
  icon: LucideIcon
  title: string
  body: string
}

const SERVICES: Service[] = [
  {
    icon: Instagram,
    title: 'Manage your Instagram',
    body: 'Content calendars, captions, hashtags, posting — all handled. Your brand stays consistent.',
  },
  {
    icon: Megaphone,
    title: 'Create ad campaigns',
    body: 'UGC-style video ads, Meta campaigns, scroll-stopping creatives — I build and launch them.',
  },
  {
    icon: Mail,
    title: 'Build email flows',
    body: 'Welcome series, abandoned cart, post-purchase — Klaviyo flows that capture revenue on autopilot.',
  },
]

export default function Services() {
  return (
    <section id="work" className="relative px-6 py-24 md:py-32 overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto">
        <Reveal>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-center text-gray-900 tracking-tight mb-16 leading-[1.04]">
            Your marketing is either costing too much
            <br className="hidden md:block" />{' '}
            <span className="italic text-fuchsia-500">or not happening at all.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 100}>
              <div className="glass rounded-3xl p-8 flex flex-col text-center items-center transition-transform duration-300 hover:-translate-y-1">
                <div className="rounded-2xl w-14 h-14 flex items-center justify-center mb-6 bg-fuchsia-50 text-fuchsia-500">
                  <Icon size={24} />
                </div>
                <h3 className="font-display text-2xl md:text-3xl text-gray-900 tracking-tight mb-3">{title}</h3>
                <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-8">{body}</p>
                <a
                  href="#start"
                  className="btn-outline mt-auto rounded-full px-5 py-2.5 text-sm font-medium inline-flex items-center gap-2"
                >
                  Learn more <ArrowRight size={16} />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
