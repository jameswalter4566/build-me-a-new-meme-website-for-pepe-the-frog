import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import Pepe from './Pepe'
import { memes } from '../data/memes'

const tags = ['all', 'classic', 'reaction', 'mood', 'flex', 'rare', 'wholesome']

export default function MemeGallery() {
  const [active, setActive] = useState('all')
  const [reactions, setReactions] = useState<Record<string, number>>(() =>
    Object.fromEntries(memes.map((m, i) => [m.id, 42 + i * 7])),
  )

  const filtered = useMemo(
    () => (active === 'all' ? memes : memes.filter((m) => m.tag === active)),
    [active],
  )

  return (
    <section id="memes" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-center text-center">
          <span className="chip">the rare pepe pond</span>
          <h2 className="section-title mt-4">Meme Gallery</h2>
          <p className="mt-4 max-w-2xl text-lg text-pepe-100/75">
            A curated pond of certified Pepes. Give your favorites a vibe check —
            every tap is a "feels good man."
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setActive(t)}
              className={`rounded-full px-4 py-2 text-sm font-bold uppercase tracking-wide transition ${
                active === t
                  ? 'bg-pepe-400 text-swamp-900 shadow-[0_4px_0_#386e14]'
                  : 'border border-pepe-500/30 text-pepe-100/70 hover:border-pepe-400 hover:text-pepe-50'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((m, i) => (
            <motion.article
              layout
              key={m.id}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: (i % 4) * 0.05 }}
              className="card group overflow-hidden"
            >
              <div className="relative flex aspect-square items-center justify-center bg-gradient-to-br from-pepe-900/40 to-swamp-900 p-6">
                <div className="absolute left-3 top-3 chip !py-1 !text-xs">{m.tag}</div>
                <Pepe
                  mood={m.mood}
                  title={m.title}
                  className="h-40 w-40 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl text-pepe-100">{m.title}</h3>
                <p className="mt-1 text-sm text-pepe-100/65">{m.caption}</p>
                <button
                  onClick={() =>
                    setReactions((r) => ({ ...r, [m.id]: (r[m.id] ?? 0) + 1 }))
                  }
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-pepe-500/30 px-3 py-1.5 text-sm font-semibold text-pepe-200 transition hover:border-pepe-400 hover:bg-pepe-500/15 active:scale-95"
                >
                  💚 {reactions[m.id]}
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
