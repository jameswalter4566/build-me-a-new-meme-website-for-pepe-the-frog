import { motion } from 'framer-motion'
import Pepe from './Pepe'
import FloatingPepes from './FloatingPepes'

const stats = [
  { value: '∞', label: 'Rare Pepes' },
  { value: '100%', label: 'Frog Energy' },
  { value: '24/7', label: 'Feels Good' },
]

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-14 sm:pt-20">
      <FloatingPepes />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-5 w-fit lg:mx-0"
          >
            <span className="chip">🐸 the meme home of Pepe the Frog</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display text-6xl leading-[0.92] text-pepe-100 text-outline sm:text-7xl md:text-8xl"
          >
            PEPE
            <br />
            <span className="text-pepe-400">EVERYTHING</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-6 max-w-xl text-lg text-pepe-100/80 sm:text-xl lg:mx-0"
          >
            Pepe is everything. Everything is Pepe. Dive into the pond, mint your
            feelings into memes, and join the greenest, comfiest corner of the
            internet.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <a href="#generator" className="btn-primary">
              🎨 Make a Pepe Meme
            </a>
            <a href="#memes" className="btn-ghost">
              Explore the Pond
            </a>
          </motion.div>

          <div className="mt-10 flex items-center justify-center gap-8 lg:justify-start">
            {stats.map((s) => (
              <div key={s.label} className="text-center lg:text-left">
                <div className="font-display text-3xl text-pepe-300 sm:text-4xl">{s.value}</div>
                <div className="text-xs uppercase tracking-widest text-pepe-100/60">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 90, damping: 12, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute -inset-8 -z-10 rounded-full bg-pepe-500/20 blur-3xl" />
            <div className="animate-floaty">
              <Pepe
                mood="happy"
                title="The one and only Pepe"
                className="h-64 w-64 drop-shadow-[0_20px_40px_rgba(0,0,0,0.45)] sm:h-80 sm:w-80 md:h-[26rem] md:w-[26rem]"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7, type: 'spring' }}
              className="absolute -right-2 top-4 rotate-6 rounded-2xl border-2 border-swamp-900 bg-pepe-300 px-4 py-2 font-display text-lg text-swamp-900 shadow-lg sm:-right-6"
            >
              feels good man
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, type: 'spring' }}
              className="absolute -left-2 bottom-10 -rotate-6 rounded-2xl border-2 border-swamp-900 bg-pepe-100 px-4 py-2 font-display text-lg text-swamp-900 shadow-lg sm:-left-8"
            >
              rare
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
