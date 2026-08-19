import { motion } from 'framer-motion'
import Pepe from './Pepe'

const pillars = [
  {
    icon: '🌍',
    title: 'Pepe is Everywhere',
    body: 'Every timeline, every group chat, every corner of the web. You cannot escape the frog — and honestly, why would you want to?',
  },
  {
    icon: '💚',
    title: 'Pepe is a Feeling',
    body: 'Happy, sad, smug, comfy. Whatever you feel, there is a Pepe for it. Pepe is the universal language of vibes.',
  },
  {
    icon: '🐸',
    title: 'Pepe is Everything',
    body: 'Not a coin. Not a company. A movement. Pepe Everything means the frog belongs to all of us, forever, for free.',
  },
]

export default function Manifesto() {
  return (
    <section id="manifesto" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="chip">the pepe everything manifesto</span>
          <h2 className="section-title mt-4">Why Pepe? Because Everything.</h2>
          <p className="mt-5 text-lg text-pepe-100/75">
            In the beginning there was the frog. Then there was the meme. Then
            there was <span className="font-bold text-pepe-300">everything</span>. This
            is our little swamp — a home for the greatest reaction image ever
            drawn and the people who love it.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card p-7 text-center hover:border-pepe-400/50 transition-colors"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-pepe-500/15 text-3xl">
                {p.icon}
              </div>
              <h3 className="font-display text-2xl text-pepe-100">{p.title}</h3>
              <p className="mt-3 text-pepe-100/70">{p.body}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 grid items-center gap-8 rounded-3xl border border-pepe-500/25 bg-gradient-to-br from-swamp-800 to-swamp-700 p-8 sm:p-12 md:grid-cols-[1fr_auto]">
          <div>
            <h3 className="font-display text-3xl text-pepe-100 sm:text-4xl">
              Rare, but for everyone.
            </h3>
            <p className="mt-4 max-w-2xl text-pepe-100/75">
              The old rule was "rare Pepes." The new rule is Pepe Everything —
              infinite rare Pepes, minted straight from your imagination. No
              gatekeepers, no paywalls. Just you, a caption, and the frog.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['#feelsgoodman', '#rarepepe', '#frogszn', '#pepeeverything'].map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
          </div>
          <div className="flex justify-center gap-2">
            <Pepe mood="cool" className="h-24 w-24 animate-floaty" />
            <Pepe mood="rich" className="mt-8 h-24 w-24 animate-floaty [animation-delay:-3s]" />
          </div>
        </div>
      </div>
    </section>
  )
}
