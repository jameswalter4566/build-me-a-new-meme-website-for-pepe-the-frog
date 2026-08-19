import { motion } from 'framer-motion'
import Pepe from './Pepe'

const stats = [
  { label: 'Total Supply', value: '∞', note: 'infinite rare Pepes' },
  { label: 'Frog Tax', value: '0%', note: 'the swamp is free' },
  { label: 'Liquidity', value: 'Comfy', note: 'locked in vibes' },
  { label: 'Utility', value: 'Feels Good', note: 'that is the whole point' },
]

const distribution = [
  { label: 'Pure Memes', pct: 45, color: '#7ec73a' },
  { label: 'Good Vibes', pct: 30, color: '#489015' },
  { label: 'Community Feels', pct: 20, color: '#9fdb64' },
  { label: 'Chaos Reserve', pct: 5, color: '#c3ea9c' },
]

export default function Pepenomics() {
  return (
    <section id="pepenomics" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-center text-center">
          <span className="chip">the economics of vibes</span>
          <h2 className="section-title mt-4">Pepenomics</h2>
          <p className="mt-4 max-w-2xl text-lg text-pepe-100/75">
            No wallet required. The only currency in the swamp is good feelings —
            and there is an unlimited supply. Here is how the vibes break down.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="card p-6 text-center"
            >
              <div className="font-display text-4xl text-pepe-300">{s.value}</div>
              <div className="mt-1 font-bold uppercase tracking-wide text-pepe-100">{s.label}</div>
              <div className="mt-1 text-sm text-pepe-100/60">{s.note}</div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-2">
          <div className="card p-8">
            <h3 className="font-display text-2xl text-pepe-100">Vibe Distribution</h3>
            <div className="mt-6 space-y-5">
              {distribution.map((d, i) => (
                <div key={d.label}>
                  <div className="mb-1.5 flex items-center justify-between text-sm font-semibold text-pepe-100/80">
                    <span>{d.label}</span>
                    <span>{d.pct}%</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-swamp-900">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${d.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: i * 0.12, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ background: d.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-pepe-500/25 bg-gradient-to-br from-pepe-900/50 to-swamp-900 p-10 text-center">
            <div className="flex gap-3">
              <Pepe mood="rich" className="h-24 w-24 animate-floaty" />
              <Pepe mood="happy" className="mt-6 h-20 w-20 animate-floaty [animation-delay:-2s]" />
              <Pepe mood="cool" className="h-24 w-24 animate-floaty [animation-delay:-4s]" />
            </div>
            <p className="mt-6 max-w-sm font-display text-2xl text-pepe-100 text-outline">
              "The best investment is a good laugh."
            </p>
            <p className="mt-2 text-sm text-pepe-100/60">— Pepe, probably</p>
          </div>
        </div>
      </div>
    </section>
  )
}
