import {
  Instagram,
  Megaphone,
  MessageCircle,
  Mail,
  ShoppingBag,
  Music2,
  Globe,
  Palette,
  type LucideIcon,
} from 'lucide-react'
import Reveal from './Reveal'

type Tool = {
  name: string
  Icon: LucideIcon
}

const tools: Tool[] = [
  { name: 'Instagram', Icon: Instagram },
  { name: 'Meta Ads', Icon: Megaphone },
  { name: 'WhatsApp', Icon: MessageCircle },
  { name: 'Klaviyo', Icon: Mail },
  { name: 'Shopify', Icon: ShoppingBag },
  { name: 'TikTok', Icon: Music2 },
  { name: 'Google', Icon: Globe },
  { name: 'Canva', Icon: Palette },
]

export default function TrustBar() {
  return (
    <section className="relative py-14 md:py-16 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="text-center text-gray-500 text-base md:text-lg">
            Plugs straight into the{' '}
            <span className="text-fuchsia-500 font-medium">tools you already use</span>
          </p>
        </Reveal>
      </div>

      <Reveal delay={120}>
        {/* Full-bleed continuous strip — four identical copies so the track
            always covers even very wide viewports, and the -50% translate is
            an exact multiple of one copy's width: perfectly seamless loop. */}
        <div className="w-full overflow-hidden mt-8 md:mt-10">
          <div className="flex w-max animate-marquee" style={{ animationDuration: '68s' }}>
            {[0, 1, 2, 3].map((copy) => (
              <div key={copy} className="flex gap-4 pr-4" aria-hidden={copy > 0}>
                {tools.map(({ name, Icon }) => (
                  <div
                    key={`${copy}-${name}`}
                    className="card rounded-full px-5 py-2.5 flex items-center gap-2 text-gray-500"
                  >
                    <Icon size={16} className="text-fuchsia-400" aria-hidden />
                    <span className="text-sm font-medium whitespace-nowrap">{name}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
