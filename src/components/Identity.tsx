import Reveal from './Reveal'

type Trait = {
  title: string
  image: string
}

const TRAITS: Trait[] = [
  { title: 'I learn your business', image: '/assets/card-1.jpg' },
  { title: 'I follow your instructions', image: '/assets/card-2.png' },
  { title: 'I get better over time', image: '/assets/card-3.png' },
  { title: 'I run your entire marketing', image: '/assets/card-4.png' },
]

export default function Identity() {
  return (
    <section className="relative px-6 py-24 md:py-32 overflow-hidden">
      <div className="relative z-10 max-w-5xl mx-auto">
        <Reveal>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-center text-gray-900 tracking-tight mb-16 leading-[1.04]">
            I&apos;m not a chatbot.
            <br />
            I&apos;m an <span className="italic text-fuchsia-500">AI employee.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TRAITS.map(({ title, image }, i) => (
            <Reveal key={title} delay={i * 100}>
              <div className="glass rounded-3xl p-3 transition-transform duration-300 hover:-translate-y-1">
                <h3 className="font-display text-2xl md:text-3xl text-gray-900 tracking-tight px-4 pt-3 pb-4">{title}</h3>
                <div className="rounded-2xl overflow-hidden aspect-video bg-gray-100">
                  <img
                    src={image}
                    alt={title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
