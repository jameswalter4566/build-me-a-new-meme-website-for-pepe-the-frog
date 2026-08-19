import Pepe from './Pepe'

const socials = [
  { label: 'X / Twitter', href: 'https://x.com', icon: '𝕏' },
  { label: 'Telegram', href: 'https://telegram.org', icon: '✈️' },
  { label: 'Discord', href: 'https://discord.com', icon: '🎮' },
  { label: 'Reddit', href: 'https://www.reddit.com/r/pepethefrog', icon: '👽' },
]

export default function Community() {
  return (
    <section id="community" className="relative overflow-hidden">
      <div className="mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 sm:py-28">
        <div className="mx-auto mb-6 w-fit animate-floaty">
          <Pepe mood="love" className="h-24 w-24" />
        </div>
        <h2 className="section-title">Join the Swamp</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-pepe-100/75">
          Pepe is better with friends. Hop into the community, share your rarest
          Pepes, and remember: we are all gonna make it. 🐸
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <span className="text-lg">{s.icon}</span> {s.label}
            </a>
          ))}
        </div>

        <a href="#generator" className="btn-primary mt-8">
          🎨 Make Your First Pepe
        </a>
      </div>

      <footer className="border-t border-pepe-500/20 bg-swamp-900/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-left">
          <div className="flex items-center gap-2.5">
            <Pepe mood="happy" className="h-9 w-9" />
            <span className="font-display text-xl text-pepe-100">
              PEPE<span className="text-pepe-400">EVERYTHING</span>
            </span>
          </div>
          <p className="text-sm text-pepe-100/50">
            Pepe Everything is a community meme project made for fun. Not affiliated
            with any coin or company. Feels good man.
          </p>
          <p className="text-sm text-pepe-100/40">© {new Date().getFullYear()} · built in the swamp</p>
        </div>
      </footer>
    </section>
  )
}
