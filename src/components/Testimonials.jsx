const testimonials = [
  {
    quote: 'Maison Éclat transformed our brand from a local label into an internationally recognized name. Their attention to detail is unmatched.',
    name: 'Sophie Moreau',
    role: 'Founder, Lumière Atelier',
  },
  {
    quote: 'The spatial design for our flagship store increased foot traffic by 40%. Every corner feels intentional and luxurious.',
    name: 'James Okonkwo',
    role: 'CEO, Meridian Retail Group',
  },
  {
    quote: 'Working with their creative team felt like a masterclass in visual storytelling. Our campaign exceeded every expectation.',
    name: 'Elena Vasquez',
    role: 'Marketing Director, NOVA',
  },
]

export default function Testimonials() {
  return (
    <section className="section-padding py-20 md:py-28 lg:py-36 overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
        <div className="reveal">
          <p className="label-text mb-3">Client Voices</p>
          <h2 className="heading-lg text-noir">Testimonials</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {testimonials.map((t, i) => (
          <blockquote
            key={t.name}
            className="reveal group relative p-8 md:p-10 border border-noir/8 hover:border-terracotta/30 transition-colors duration-500"
            style={{ transitionDelay: `${i * 0.12}s` }}
          >
            <span className="font-display text-6xl text-terracotta/20 leading-none block mb-4">"</span>
            <p className="text-noir/70 leading-relaxed mb-8 text-sm md:text-base">
              {t.quote}
            </p>
            <footer>
              <p className="font-medium text-noir text-sm">{t.name}</p>
              <p className="text-noir/40 text-xs uppercase tracking-wider mt-1">{t.role}</p>
            </footer>
            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-terracotta group-hover:w-full transition-all duration-700" />
          </blockquote>
        ))}
      </div>
    </section>
  )
}
