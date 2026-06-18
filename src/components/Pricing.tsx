import { Check } from 'lucide-react'
import Reveal from './Reveal'

const features = [
  'Instagram & social management',
  'Ad campaigns & UGC creatives',
  'Email & SMS flows (Klaviyo)',
  'Content calendar & copywriting',
  'Unlimited requests on WhatsApp',
  'Weekly reports & improvements',
]

export default function Pricing() {
  return (
    <section className="relative px-6 py-24 md:py-32 overflow-hidden">
      <div className="relative max-w-3xl mx-auto text-center">
        <p className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.25em] text-fuchsia-600 mb-5">
          Simple pricing
        </p>
        <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-gray-900 tracking-tight leading-[1.04]">
          One price. <span className="italic text-fuchsia-500">Everything included.</span>
        </h2>
        <p className="mt-6 text-lg md:text-xl text-gray-600 leading-relaxed">
          No tiers, no surprises. One flat rate for a full marketing team in one chat.
        </p>
      </div>

      <Reveal delay={120}>
        <div className="relative max-w-lg mx-auto mt-12 glass rounded-[2rem] p-8 md:p-10">
          <span className="btn-pink rounded-full px-4 py-1 text-xs font-semibold">
            Flat rate
          </span>

          <div className="mt-6 flex items-end gap-2">
            <span className="font-display text-7xl md:text-8xl tracking-tight text-gray-900 leading-none">$200</span>
            <span className="text-gray-500 mb-1.5">/month</span>
          </div>
          <p className="mt-2 text-gray-500 text-sm">No contracts. Cancel anytime.</p>

          <ul className="mt-8 space-y-3">
            {features.map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-base md:text-lg text-gray-600 leading-relaxed">
                <span className="rounded-full w-5 h-5 shrink-0 flex items-center justify-center bg-fuchsia-50 text-fuchsia-500">
                  <Check size={12} strokeWidth={3} />
                </span>
                {feature}
              </li>
            ))}
          </ul>

          <a
            href="#start"
            className="btn-pink rounded-full w-full text-center py-4 text-base font-medium mt-8 inline-block"
          >
            Let Me Work For You
          </a>
        </div>
      </Reveal>
    </section>
  )
}
