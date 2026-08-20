const collections = [
  {
    id: 1,
    title: 'Nocturne',
    season: 'Autumn / Winter',
    description: 'Deep shadows and luminous textures — a collection born from the mystery of twilight.',
    gradient: 'from-noir via-noir/80 to-terracotta/40',
    accent: '#c4704a',
    tag: 'New',
  },
  {
    id: 2,
    title: 'Solstice',
    season: 'Spring / Summer',
    description: 'Light-washed linens and organic silhouettes celebrating the longest days.',
    gradient: 'from-sage/60 via-cream to-blush/60',
    accent: '#7d8b6f',
    tag: null,
  },
  {
    id: 3,
    title: 'Atelier',
    season: 'Permanent',
    description: 'Bespoke pieces crafted in our Paris atelier — where tradition meets innovation.',
    gradient: 'from-gold/30 via-cream to-ivory',
    accent: '#c9a962',
    tag: 'Bespoke',
  },
]

export default function Collections() {
  return (
    <section id="collections" className="section-padding py-20 md:py-28 lg:py-36">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
        <div className="reveal">
          <p className="label-text mb-3">Curated Works</p>
          <h2 className="heading-lg text-noir">Collections</h2>
        </div>
        <p className="reveal text-noir/55 max-w-sm leading-relaxed text-sm md:text-base" style={{ transitionDelay: '0.1s' }}>
          Each collection tells a story — woven from fabric, light, and the spaces we inhabit.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {collections.map((item, i) => (
          <article
            key={item.id}
            className="reveal group cursor-pointer"
            style={{ transitionDelay: `${i * 0.12}s` }}
          >
            <div className={`image-placeholder aspect-[3/4] bg-gradient-to-br ${item.gradient} mb-5 relative`}>
              {item.tag && (
                <span className="absolute top-4 left-4 bg-ivory/90 backdrop-blur-sm text-noir text-[10px] uppercase tracking-widest px-3 py-1.5 font-medium">
                  {item.tag}
                </span>
              )}
              <div className="absolute inset-0 flex items-end p-6 md:p-8">
                <div className="transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="text-ivory text-xs uppercase tracking-widest">View Collection →</span>
                </div>
              </div>
              {/* Decorative number */}
              <span
                className="absolute bottom-4 right-6 font-display text-7xl md:text-8xl font-light opacity-10 group-hover:opacity-20 transition-opacity"
                style={{ color: item.accent }}
              >
                0{item.id}
              </span>
            </div>
            <div className="space-y-2">
              <p className="label-text text-xs">{item.season}</p>
              <h3 className="font-display text-2xl md:text-3xl font-light group-hover:text-terracotta transition-colors">
                {item.title}
              </h3>
              <p className="text-noir/50 text-sm leading-relaxed">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
