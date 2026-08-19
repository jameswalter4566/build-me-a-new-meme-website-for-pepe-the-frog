import { motion } from 'framer-motion'
import type { PepeMood } from './Pepe'
import Pepe from './Pepe'

type Phase = {
  phase: string
  title: string
  status: 'done' | 'active' | 'soon'
  mood: PepeMood
  items: string[]
}

const phases: Phase[] = [
  {
    phase: 'Phase 1',
    title: 'Hatch the Pond',
    status: 'done',
    mood: 'classic',
    items: ['Draw the frog', 'Say "feels good man"', 'Build the swamp (this site)'],
  },
  {
    phase: 'Phase 2',
    title: 'Meme Everything',
    status: 'active',
    mood: 'happy',
    items: ['Launch the meme generator', 'Fill the gallery with rare Pepes', 'Achieve peak comfy'],
  },
  {
    phase: 'Phase 3',
    title: 'Frogs Assemble',
    status: 'soon',
    mood: 'cool',
    items: ['Grow the community', 'Weekly meme contests', 'Pepe reaction pack drops'],
  },
  {
    phase: 'Phase 4',
    title: 'Pepe Everything',
    status: 'soon',
    mood: 'rich',
    items: ['Pepe on every screen', 'Global frog domination', 'Ascend to meme nirvana'],
  },
]

const statusStyles: Record<Phase['status'], string> = {
  done: 'bg-pepe-400 text-swamp-900',
  active: 'bg-pepe-300 text-swamp-900 animate-pulse',
  soon: 'bg-swamp-700 text-pepe-200 border border-pepe-500/30',
}

const statusLabel: Record<Phase['status'], string> = {
  done: '✓ Done',
  active: '⚡ In Progress',
  soon: '⏳ Soon',
}

export default function Roadmap() {
  return (
    <section id="roadmap" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-center text-center">
          <span className="chip">the master plan</span>
          <h2 className="section-title mt-4">The Pepe Roadmap</h2>
          <p className="mt-4 max-w-2xl text-lg text-pepe-100/75">
            A totally serious, extremely professional plan to bring Pepe to
            absolutely everything.
          </p>
        </div>

        <div className="relative mt-14">
          <div className="absolute left-4 top-0 hidden h-full w-1 rounded-full bg-pepe-500/25 md:left-1/2 md:block md:-translate-x-1/2" />
          <div className="space-y-8">
            {phases.map((p, i) => (
              <motion.div
                key={p.phase}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45 }}
                className={`relative md:flex md:items-center md:gap-8 ${
                  i % 2 === 0 ? '' : 'md:flex-row-reverse'
                }`}
              >
                <div className="md:w-1/2">
                  <div className="card p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-display text-lg text-pepe-400">{p.phase}</span>
                      <span className={`rounded-full px-3 py-1 text-xs font-bold ${statusStyles[p.status]}`}>
                        {statusLabel[p.status]}
                      </span>
                    </div>
                    <h3 className="mt-2 flex items-center gap-2 font-display text-2xl text-pepe-100">
                      <Pepe mood={p.mood} className="h-9 w-9" />
                      {p.title}
                    </h3>
                    <ul className="mt-4 space-y-2">
                      {p.items.map((it) => (
                        <li key={it} className="flex items-start gap-2 text-pepe-100/75">
                          <span className="mt-1 text-pepe-400">🐸</span>
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="absolute left-4 top-6 hidden h-5 w-5 -translate-x-1/2 rounded-full border-4 border-swamp-900 bg-pepe-400 md:left-1/2 md:block" />
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
