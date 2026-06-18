import { Play } from 'lucide-react'

const VIDEO_URL = '/assets/hero-bg.mp4'
const POSTER = '/assets/hero-poster.png'

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-white flex flex-col justify-end">
      {/* Simple looping background video (poster prevents any black flash).
          Scaled slightly past the frame so encoded edge artifacts never show. */}
      <video
        className="absolute inset-0 w-full h-full object-cover scale-[1.03]"
        src={VIDEO_URL}
        poster={POSTER}
        muted
        loop
        playsInline
        autoPlay
        preload="auto"
        style={{ objectPosition: 'center 28%' }}
      />

      {/* Slim wash at the top for nav legibility */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/60 to-transparent pointer-events-none" />

      {/* White base bottom-left so the text reads, fading up to keep Jasmyn clear */}
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-white via-white/70 to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 left-0 w-3/5 bg-gradient-to-r from-white/70 via-white/20 to-transparent pointer-events-none" />

      {/* Hero content — anchored bottom-left */}
      <div className="relative z-10 w-full">
        <div className="max-w-6xl mx-auto px-6 pb-16 md:pb-24">
          <div className="hero-rise max-w-xl" style={{ animationDelay: '0.05s' }}>
            <p className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.25em] text-fuchsia-600 mb-5">
              Meet Jasmyn
            </p>

            <h1 className="font-display text-6xl md:text-7xl lg:text-8xl text-gray-900 tracking-tight leading-[0.98] mb-5">
              Your new AI <span className="italic text-shimmer">marketing&nbsp;employee.</span>
            </h1>

            <p className="text-gray-600 text-lg md:text-xl leading-relaxed mb-8 max-w-md">
              I run your ads, emails, social, and content — all from WhatsApp. From{' '}
              <span className="text-gray-900 font-semibold">$200/mo</span>, no contracts.
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-4">
              <a href="#start" className="btn-pink rounded-full px-7 py-3.5 text-base font-medium">
                Let Me Work For You
              </a>
              <a
                href="#meet"
                className="inline-flex items-center gap-2.5 text-gray-900 font-medium text-base hover:text-fuchsia-600 transition-colors group/btn"
              >
                <span className="flex items-center justify-center w-9 h-9 rounded-full border border-gray-300 bg-white/70 backdrop-blur-sm group-hover/btn:border-fuchsia-300 transition-colors">
                  <Play size={14} className="ml-0.5" fill="currentColor" />
                </span>
                See how she works
              </a>
            </div>

            <p className="mt-7 text-sm text-gray-500">
              No contracts · Cancel anytime · Set up in a day
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
