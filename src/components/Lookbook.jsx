const looks = [
  { id: 1, title: 'Urban Reverie', category: 'Editorial', gradient: 'from-noir/70 to-sage/50', size: 'large' },
  { id: 2, title: 'Soft Architecture', category: 'Interior', gradient: 'from-cream to-blush', size: 'small' },
  { id: 3, title: 'Monochrome Pulse', category: 'Fashion', gradient: 'from-noir to-noir/60', size: 'small' },
  { id: 4, title: 'Golden Hour', category: 'Campaign', gradient: 'from-gold/40 to-terracotta/30', size: 'medium' },
  { id: 5, title: 'Raw Silk', category: 'Textile', gradient: 'from-ivory to-sage/30', size: 'medium' },
  { id: 6, title: 'Negative Space', category: 'Art Direction', gradient: 'from-blush/50 to-cream', size: 'large' },
]

export default function Lookbook() {
  return (
    <section id="lookbook" className="py-20 md:py-28 lg:py-36 bg-noir text-ivory overflow-hidden">
      <div className="section-padding mb-10 md:mb-14">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="reveal">
            <p className="label-text mb-3 text-gold">Visual Journal</p>
            <h2 className="heading-lg">Lookbook</h2>
          </div>
          <p className="reveal text-ivory/50 max-w-sm text-sm md:text-base leading-relaxed" style={{ transitionDelay: '0.1s' }}>
            A curated visual diary of our latest shoots, installations, and creative experiments.
          </p>
        </div>
      </div>

      {/* Desktop grid */}
      <div className="section-padding hidden md:grid grid-cols-12 gap-4 lg:gap-5">
        {looks.map((look, i) => (
          <div
            key={look.id}
            className={`reveal group cursor-pointer relative overflow-hidden ${
              look.size === 'large' ? 'col-span-5 row-span-2' :
              look.size === 'medium' ? 'col-span-4' : 'col-span-3'
            }`}
            style={{ transitionDelay: `${i * 0.08}s` }}
          >
            <div
              className={`bg-gradient-to-br ${look.gradient} ${
                look.size === 'large' ? 'aspect-[4/5]' : 'aspect-[4/5]'
              } w-full transition-transform duration-700 group-hover:scale-105`}
            />
            <div className="absolute inset-0 bg-noir/0 group-hover:bg-noir/30 transition-colors duration-500 flex items-end p-5 lg:p-6">
              <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <p className="text-gold text-[10px] uppercase tracking-widest mb-1">{look.category}</p>
                <h3 className="font-display text-xl lg:text-2xl font-light">{look.title}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile horizontal scroll */}
      <div className="md:hidden">
        <div className="lookbook-scroll flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 pb-4">
          {looks.map((look) => (
            <div
              key={look.id}
              className="snap-center shrink-0 w-[75vw] max-w-[300px]"
            >
              <div className={`bg-gradient-to-br ${look.gradient} aspect-[3/4] w-full mb-3`} />
              <p className="text-gold text-[10px] uppercase tracking-widest mb-1">{look.category}</p>
              <h3 className="font-display text-xl font-light">{look.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
