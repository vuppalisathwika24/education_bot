const stats = [
  { value: '12+', label: 'Years of Craft' },
  { value: '240', label: 'Collections' },
  { value: '18', label: 'Countries' },
  { value: '50+', label: 'Design Awards' },
]

export default function About() {
  return (
    <section id="about" className="section-padding py-20 md:py-28 lg:py-36">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Visual side */}
        <div className="reveal relative order-2 lg:order-1">
          <div className="relative aspect-[4/5] max-w-md mx-auto lg:mx-0">
            <div className="absolute inset-0 bg-gradient-to-br from-terracotta/20 via-blush/40 to-sage/20 rounded-sm" />
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-noir hidden md:block" />
            <div className="absolute -top-4 -left-4 w-full h-full border border-noir/10" />
            <div className="relative m-6 aspect-[4/5] bg-gradient-to-t from-noir/30 via-cream to-ivory flex items-center justify-center">
              <span className="font-display text-6xl md:text-7xl text-noir/10 font-light italic">MÉ</span>
            </div>
          </div>
        </div>

        {/* Text side */}
        <div className="order-1 lg:order-2">
          <div className="reveal">
            <p className="label-text mb-3">Our Philosophy</p>
            <h2 className="heading-lg text-noir mb-6 md:mb-8">
              Design as a<br />
              <em className="italic font-normal text-terracotta not-italic">Living Language</em>
            </h2>
          </div>

          <div className="reveal space-y-5 text-noir/60 leading-relaxed" style={{ transitionDelay: '0.1s' }}>
            <p>
              Founded in Paris, Maison Éclat bridges the worlds of fashion and spatial design.
              We believe every garment, every room, every brand touchpoint should evoke emotion
              before explanation.
            </p>
            <p>
              Our multidisciplinary team of designers, stylists, and architects collaborates
              seamlessly — creating cohesive visual worlds that resonate across cultures and
              generations.
            </p>
          </div>

          <blockquote className="reveal mt-8 pl-6 border-l-2 border-terracotta" style={{ transitionDelay: '0.2s' }}>
            <p className="font-display text-xl md:text-2xl italic text-noir/80 leading-relaxed">
              "We don't follow trends — we translate the pulse of culture into tangible beauty."
            </p>
            <footer className="mt-3 text-sm text-noir/40">
              — Camille Laurent, Creative Director
            </footer>
          </blockquote>
        </div>
      </div>

      {/* Stats bar */}
      <div className="reveal mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 border-t border-noir/10 pt-12 md:pt-16">
        {stats.map((stat, i) => (
          <div key={stat.label} className="text-center md:text-left" style={{ transitionDelay: `${i * 0.08}s` }}>
            <p className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-terracotta mb-2">
              {stat.value}
            </p>
            <p className="text-xs uppercase tracking-widest text-noir/45">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
