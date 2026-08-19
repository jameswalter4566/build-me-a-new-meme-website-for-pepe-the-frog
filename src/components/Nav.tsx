import { useState } from 'react'
import Pepe from './Pepe'

const links = [
  { label: 'Manifesto', href: '#manifesto' },
  { label: 'Memes', href: '#memes' },
  { label: 'Generator', href: '#generator' },
  { label: 'Pepenomics', href: '#pepenomics' },
  { label: 'Roadmap', href: '#roadmap' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-pepe-500/20 bg-swamp-900/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5 group">
          <Pepe mood="happy" className="h-10 w-10 transition-transform group-hover:animate-wobble" />
          <span className="font-display text-2xl leading-none tracking-wide text-pepe-100">
            PEPE<span className="text-pepe-400">EVERYTHING</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-pepe-100/80 transition hover:bg-pepe-500/15 hover:text-pepe-50"
            >
              {l.label}
            </a>
          ))}
          <a href="#generator" className="btn-primary ml-2 !px-5 !py-2 !text-sm">
            Make a Meme
          </a>
        </div>

        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-pepe-500/40 text-pepe-100 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2">
            {open ? (
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-pepe-500/20 bg-swamp-900/95 px-4 pb-4 pt-2 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 text-base font-semibold text-pepe-100/90 hover:bg-pepe-500/15"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#generator"
            onClick={() => setOpen(false)}
            className="btn-primary mt-2 w-full"
          >
            Make a Meme
          </a>
        </div>
      )}
    </header>
  )
}
