const items = [
  'PEPE EVERYTHING',
  'FEELS GOOD MAN',
  'RARE PEPE',
  'GM FROGS',
  'ONE OF US',
  'FROG SZN',
  'WAGMI',
  'TO THE POND',
  'STILL EARLY',
]

export default function Marquee() {
  const row = [...items, ...items]
  return (
    <div className="relative overflow-hidden border-y-2 border-pepe-500/30 bg-pepe-400 py-3 text-swamp-900">
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="mx-6 font-display text-xl uppercase tracking-wide">
            {t} <span className="mx-4 text-swamp-900/60">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
