import { X, Check } from 'lucide-react'
import Reveal from './Reveal'

const ITEMS = [
  { icon: X, title: 'No More DIY', sub: 'Marketing at midnight', good: false },
  { icon: X, title: 'No More Agencies', sub: '$3K/mo for PDFs', good: false },
  { icon: Check, title: 'Just Results', sub: 'More traffic, content & sales', good: true },
]

export default function Comparison() {
  return (
    <section className="relative px-6 py-12">
      <div className="max-w-5xl mx-auto glass rounded-3xl">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100">
          {ITEMS.map(({ icon: Icon, title, sub, good }, i) => (
            <Reveal key={title} delay={i * 100}>
              <div className="flex flex-col items-center text-center gap-2 px-8 py-10 transition-transform duration-300 hover:-translate-y-1">
                <div
                  className={`flex items-center gap-2 font-display text-xl md:text-2xl tracking-tight ${
                    good ? 'text-gray-900' : 'text-gray-700'
                  }`}
                >
                  <Icon
                    size={18}
                    className={good ? 'text-fuchsia-500' : 'text-gray-300'}
                    strokeWidth={2.5}
                  />
                  {title}
                </div>
                <p className="text-gray-400 text-sm uppercase tracking-[0.25em]">{sub}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
