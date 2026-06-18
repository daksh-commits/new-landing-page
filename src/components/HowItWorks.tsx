import { MessageCircle, Sparkles, TrendingUp } from 'lucide-react'
import Reveal from './Reveal'

type Step = {
  number: string
  icon: typeof MessageCircle
  title: string
  body: string
}

const steps: Step[] = [
  {
    number: '01',
    icon: MessageCircle,
    title: 'Tell her your goals',
    body: 'Add Jasmyn on WhatsApp and share your brand, products, and what you want to grow.',
  },
  {
    number: '02',
    icon: Sparkles,
    title: 'She gets to work',
    body: 'Jasmyn plans, writes, designs, and launches across your channels — usually within a day.',
  },
  {
    number: '03',
    icon: TrendingUp,
    title: 'You watch it grow',
    body: 'Approve, tweak, or step back. She reports results every week and keeps improving.',
  },
]

export default function HowItWorks() {
  return (
    <section className="relative px-6 py-24 md:py-32">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.25em] text-fuchsia-600 mb-5">
              How it works
            </p>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-gray-900 tracking-tight leading-[1.04]">
              Up and running in{' '}
              <span className="italic text-fuchsia-500">three steps</span>
            </h2>
          </div>
        </Reveal>

        <div className="relative mt-16">
          {/* Decorative connector line behind the cards (desktop only) */}
          <div
            aria-hidden
            className="pointer-events-none absolute top-24 left-0 right-0 hidden md:block h-px bg-gradient-to-r from-transparent via-fuchsia-200 to-transparent"
          />

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <Reveal key={step.number} delay={index * 120}>
                  <div className="glass rounded-3xl p-8 h-full transition-transform duration-300 hover:-translate-y-1">
                    <p className="font-display text-6xl md:text-7xl text-gradient leading-none">
                      {step.number}
                    </p>
                    <div className="mt-6 inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-fuchsia-50 text-fuchsia-500">
                      <Icon size={22} strokeWidth={2} />
                    </div>
                    <h3 className="mt-6 font-display text-2xl md:text-3xl text-gray-900 tracking-tight">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-base md:text-lg text-gray-600 leading-relaxed">
                      {step.body}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
