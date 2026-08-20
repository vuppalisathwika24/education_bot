export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-end pb-16 md:pb-24 lg:pb-32">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-ivory to-blush/40" />

      {/* Decorative geometric shapes */}
      <div className="absolute top-20 right-0 w-1/2 h-[70%] bg-gradient-to-bl from-terracotta/15 to-transparent rounded-bl-[120px] hidden md:block" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-sage/10 rounded-full blur-3xl" />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

      {/* Hero image area — CSS art fashion silhouette */}
      <div className="absolute inset-0 flex items-center justify-center md:justify-end md:pr-[8%] pointer-events-none">
        <div className="relative w-[85vw] max-w-lg md:max-w-xl lg:max-w-2xl aspect-[3/4] opacity-90">
          <div className="absolute inset-0 bg-gradient-to-t from-noir/20 via-transparent to-transparent z-10 rounded-sm" />
          <div
            className="w-full h-full bg-cover bg-center rounded-sm shadow-2xl"
            style={{
              backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(`
                <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 800'>
                  <defs>
                    <linearGradient id='bg' x1='0%' y1='0%' x2='100%' y2='100%'>
                      <stop offset='0%' style='stop-color:%23ebe4d9'/>
                      <stop offset='50%' style='stop-color:%23e8cfc4'/>
                      <stop offset='100%' style='stop-color:%23c4704a' stop-opacity='0.3'/>
                    </linearGradient>
                    <linearGradient id='figure' x1='0%' y1='0%' x2='0%' y2='100%'>
                      <stop offset='0%' style='stop-color:%230c0c0c' stop-opacity='0.85'/>
                      <stop offset='100%' style='stop-color:%230c0c0c' stop-opacity='0.6'/>
                    </linearGradient>
                  </defs>
                  <rect width='600' height='800' fill='url(%23bg)'/>
                  <ellipse cx='300' cy='680' rx='180' ry='20' fill='%230c0c0c' opacity='0.08'/>
                  <path d='M300 120 Q340 100 360 140 Q370 180 350 220 L360 400 Q365 500 340 620 L320 750 L280 750 L260 620 Q235 500 240 400 L250 220 Q230 180 240 140 Q260 100 300 120' fill='url(%23figure)' opacity='0.7'/>
                  <path d='M250 220 Q200 250 180 320 Q170 380 190 450 L200 500 M350 220 Q400 250 420 320 Q430 380 410 450 L400 500' stroke='%230c0c0c' stroke-width='2' fill='none' opacity='0.4'/>
                  <circle cx='300' cy='130' r='45' fill='%230c0c0c' opacity='0.5'/>
                  <text x='300' y='760' text-anchor='middle' font-family='Georgia,serif' font-size='14' fill='%23c4704a' opacity='0.6' letter-spacing='8'>SS 2026</text>
                </svg>
              `)}")`,
            }}
            role="img"
            aria-label="Fashion editorial hero visual"
          />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 section-padding w-full">
        <div className="max-w-4xl">
          <p className="label-text mb-4 md:mb-6 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            Fashion & Design Studio
          </p>
          <h1 className="heading-xl text-noir mb-6 md:mb-8 animate-fade-up text-balance" style={{ animationDelay: '0.4s' }}>
            Where <em className="italic text-terracotta not-italic font-normal">Form</em>
            <br />
            Meets <em className="italic font-normal">Feeling</em>
          </h1>
          <p className="text-base md:text-lg text-noir/60 max-w-md mb-8 md:mb-10 leading-relaxed animate-fade-up" style={{ animationDelay: '0.6s' }}>
            We craft immersive visual narratives — from haute couture collections to spatial design experiences that redefine modern elegance.
          </p>
          <div className="flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: '0.8s' }}>
            <a href="#collections" className="btn-primary">
              Explore Collections
              <ArrowIcon />
            </a>
            <a href="#about" className="btn-outline">
              Our Story
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: '1.2s' }}>
          <span className="text-[10px] uppercase tracking-[0.3em] text-noir/40">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-terracotta to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  )
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
