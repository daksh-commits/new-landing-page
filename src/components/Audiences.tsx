import { Check } from 'lucide-react'
import Reveal from './Reveal'

type Audience = {
  label: string
  title: string
  points: string[]
  featured?: boolean
}

const AUDIENCES: Audience[] = [
  {
    label: 'Ecom Founders',
    title: 'Ecom',
    points: [
      'Online store owners & DTC brands',
      'Dropshippers & product-based businesses',
      'Instagram & ad management',
      'Klaviyo email flows',
      'UGC-style video ads',
    ],
  },
  {
    label: 'Local Businesses',
    title: 'Local',
    featured: true,
    points: [
      'Salons, dental clinics, gyms',
      'Restaurants & contractors',
      'Real estate agents',
      'Social media & content',
      'Local SEO & visibility',
    ],
  },
  {
    label: 'Agencies',
    title: 'White Label',
    points: [
      'Your logo & branding',
      'Your pricing, my work',
      'No development cost',
      'No technical setup',
      'Recurring revenue model',
    ],
  },
]

export default function Audiences() {
  return (
    <section className="relative px-6 py-24 md:py-32 overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto">
        <Reveal>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-center text-gray-900 tracking-tight mb-16 leading-[1.04]">
            I do my best work for <span className="italic text-fuchsia-500">these businesses</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {AUDIENCES.map(({ label, title, points, featured }, i) => (
            <Reveal key={title} delay={i * 100}>
              <div
                className={`glass rounded-3xl p-8 flex flex-col transition-transform duration-300 hover:-translate-y-1 ${
                  featured ? 'md:-mt-4 md:mb-4 ring-2 ring-fuchsia-400/40' : ''
                }`}
              >
                <p className="text-fuchsia-500 text-xs font-semibold uppercase tracking-[0.25em] mb-2">
                  {label}
                </p>
                <h3 className="font-display text-3xl md:text-4xl text-gray-900 tracking-tight mb-6">{title}</h3>

                <ul className="space-y-3 mb-8">
                  {points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-base md:text-lg text-gray-600 leading-relaxed">
                      <span className="rounded-full w-5 h-5 shrink-0 flex items-center justify-center mt-0.5 bg-fuchsia-50 text-fuchsia-500">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>

                <a
                  href="#start"
                  className="btn-pink mt-auto rounded-full px-6 py-3 text-sm font-medium text-center"
                >
                  Let Me Work For You
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
