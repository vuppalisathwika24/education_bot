export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="section-padding py-8 md:py-10 border-t border-noir/8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <a href="#" className="group flex flex-col leading-none">
          <span className="font-display text-xl font-medium tracking-wide">Maison</span>
          <span className="text-[9px] uppercase tracking-[0.4em] text-terracotta font-medium">Éclat</span>
        </a>

        <p className="text-xs text-noir/35 text-center">
          © {year} Maison Éclat. All rights reserved. Crafted with intention.
        </p>

        <div className="flex gap-6">
          {['Privacy', 'Terms', 'Cookies'].map((link) => (
            <a
              key={link}
              href="#"
              className="text-[10px] uppercase tracking-widest text-noir/35 hover:text-terracotta transition-colors"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
