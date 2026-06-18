import Reveal from './Reveal'
import { useCountUp } from '../hooks/useCountUp'

/**
 * StatsBand — an animated count-up metrics band on a clean glass panel,
 * using honest product facts (not performance claims). Numbers count up
 * when scrolled into view.
 */
export default function StatsBand() {
  const price = useCountUp(200)
  const channels = useCountUp(4)
  const setup = useCountUp(1)

  return (
    <section className="relative px-6 py-20 md:py-28 overflow-hidden">
      <Reveal>
        <div className="max-w-6xl mx-auto glass rounded-[2.5rem] px-8 py-14 md:py-16 relative overflow-hidden">
          <div className="relative grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="font-display text-5xl md:text-6xl tracking-tight leading-none text-gray-900">
                <span>$</span>
                <span ref={price.ref}>{price.value}</span>
              </p>
              <p className="text-gray-500 text-base md:text-lg mt-3">Flat monthly price</p>
            </div>

            <div>
              <p className="font-display text-5xl md:text-6xl tracking-tight leading-none text-gray-900">
                <span ref={channels.ref}>{channels.value}</span>
                <span>+</span>
              </p>
              <p className="text-gray-500 text-base md:text-lg mt-3">Channels she runs</p>
            </div>

            <div>
              <p className="font-display text-5xl md:text-6xl tracking-tight leading-none text-gray-900">
                24/7
              </p>
              <p className="text-gray-500 text-base md:text-lg mt-3">Always working</p>
            </div>

            <div>
              <p className="font-display text-5xl md:text-6xl tracking-tight leading-none text-gray-900">
                <span ref={setup.ref}>{setup.value}</span>
                <span>-day</span>
              </p>
              <p className="text-gray-500 text-base md:text-lg mt-3">Typical setup time</p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
