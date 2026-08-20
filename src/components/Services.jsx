const services = [
  {
    icon: '01',
    title: 'Fashion Design',
    description: 'From concept sketches to runway-ready collections — we design garments that tell stories through silhouette, texture, and movement.',
  },
  {
    icon: '02',
    title: 'Interior & Spatial',
    description: 'Transforming environments into immersive experiences. Retail spaces, showrooms, and residential interiors with editorial precision.',
  },
  {
    icon: '03',
    title: 'Brand Identity',
    description: 'Visual systems that capture essence. Logos, typography, color palettes, and brand guidelines built for longevity.',
  },
  {
    icon: '04',
    title: 'Creative Direction',
    description: 'End-to-end art direction for campaigns, lookbooks, and digital content — ensuring every frame aligns with your vision.',
  },
]

export default function Services() {
  return (
    <section id="services" className="section-padding py-20 md:py-28 lg:py-36 bg-cream/50">
      <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
        <p className="label-text mb-3 reveal">What We Do</p>
        <h2 className="heading-lg text-noir reveal" style={{ transitionDelay: '0.1s' }}>
          Our Services
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-noir/10">
        {services.map((service, i) => (
          <article
            key={service.icon}
            className="reveal group bg-ivory p-8 md:p-10 lg:p-12 hover:bg-noir transition-colors duration-500 cursor-default"
            style={{ transitionDelay: `${i * 0.1}s` }}
          >
            <span className="font-display text-5xl font-light text-terracotta/30 group-hover:text-terracotta/60 transition-colors mb-6 block">
              {service.icon}
            </span>
            <h3 className="font-display text-2xl md:text-3xl font-light mb-4 group-hover:text-ivory transition-colors">
              {service.title}
            </h3>
            <p className="text-noir/55 group-hover:text-ivory/60 transition-colors leading-relaxed text-sm md:text-base">
              {service.description}
            </p>
            <div className="mt-6 w-8 h-px bg-terracotta group-hover:w-16 transition-all duration-500" />
          </article>
        ))}
      </div>
    </section>
  )
}
