const brands = [
  'Retool', 'remote', 'ARC', 'Raycast', 'runway', 'ramp', 'HEX', 'Vercel', 'descript'
]

const brandIcons: Record<string, string> = {
  remote: 'R',
  ARC: '◇',
  Raycast: '⚡',
  runway: 'R',
  ramp: '↗',
  Vercel: '▲',
}

export default function Brands() {
  return (
    <section className="py-10 border-y border-gray-100 bg-gray-50 overflow-hidden relative">
      <div className="absolute inset-y-0 left-0 w-36 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-36 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none" />

      <div className="flex w-max animate-scroll hover:[animation-play-state:paused]">
        {[...Array(2)].map((_, setIndex) => (
          <div key={setIndex} className="flex items-center gap-12 px-6 max-md:gap-6">
            {brands.map((brand) => (
              <div
                key={`${setIndex}-${brand}`}
                className="flex items-center gap-1.5 text-gray-400 text-sm font-medium whitespace-nowrap transition-colors hover:text-gray-700"
              >
                {brandIcons[brand] && <span className="text-lg opacity-70">{brandIcons[brand]}</span>}
                <span className="tracking-tight">{brand}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
