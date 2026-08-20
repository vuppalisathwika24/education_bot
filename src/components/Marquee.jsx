const items = [
  'Haute Couture',
  'Interior Design',
  'Brand Identity',
  'Editorial Styling',
  'Sustainable Fashion',
  'Art Direction',
]

export default function Marquee() {
  const doubled = [...items, ...items]

  return (
    <div className="bg-noir py-4 md:py-5 overflow-hidden border-y border-noir">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center mx-6 md:mx-10">
            <span className="text-ivory/80 text-sm md:text-base uppercase tracking-[0.3em] font-light">
              {item}
            </span>
            <span className="ml-6 md:ml-10 w-2 h-2 rounded-full bg-terracotta shrink-0" />
          </span>
        ))}
      </div>
    </div>
  )
}
