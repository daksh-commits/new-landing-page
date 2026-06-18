import { Quote } from 'lucide-react'
import Reveal from './Reveal'

type Testimonial = {
  quote: string
  author: string
  company: string
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote: 'She grew our Instagram from 400 to 2,800 followers in 6 weeks.',
    author: 'Ecom Founder',
    company: 'DTC Brand',
  },
  {
    quote: "Our abandoned cart flow made $8K in the first month. I didn't touch a thing.",
    author: 'Online Store Owner',
    company: 'Shopify',
  },
  {
    quote: "I haven't opened a marketing tool in 3 months. Jasmyn handles everything.",
    author: 'Agency Founder',
    company: 'Partner',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative px-6 py-24 md:py-32">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-center text-gray-900 tracking-tight mb-16 leading-[1.04]">
            Real results from <span className="italic text-fuchsia-500">real businesses</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map(({ quote, author, company }, i) => (
            <Reveal key={author} delay={i * 100}>
              <div className="glass rounded-3xl p-8 flex flex-col h-full transition-transform duration-300 hover:-translate-y-1">
                <Quote size={28} className="text-fuchsia-400 mb-5" fill="currentColor" />
                <p className="font-display text-xl md:text-2xl text-gray-800 leading-snug tracking-tight mb-8 flex-1">{quote}</p>
                <div className="border-t border-gray-100 pt-5">
                  <p className="text-gray-900 font-medium text-base">{author}</p>
                  <p className="text-gray-400 text-xs uppercase tracking-wider mt-1">{company}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
