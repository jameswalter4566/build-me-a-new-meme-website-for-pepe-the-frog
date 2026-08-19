import { useMemo } from 'react'
import Pepe, { type PepeMood } from './Pepe'

const moods: PepeMood[] = ['classic', 'happy', 'smug', 'cool', 'rich', 'love', 'angry', 'sad']

type Blob = {
  left: number
  size: number
  delay: number
  duration: number
  mood: PepeMood
  opacity: number
}

/** Slow, ambient Pepes drifting up through the swamp behind the content. */
export default function FloatingPepes({ count = 14 }: { count?: number }) {
  const blobs = useMemo<Blob[]>(() => {
    return Array.from({ length: count }).map((_, i) => {
      const seed = (i * 9301 + 49297) % 233280
      const rnd = seed / 233280
      const rnd2 = ((i * 4021 + 137) % 100) / 100
      return {
        left: Math.round(rnd * 100),
        size: 34 + Math.round(rnd2 * 70),
        delay: -Math.round(rnd * 18),
        duration: 16 + Math.round(rnd2 * 16),
        mood: moods[i % moods.length],
        opacity: 0.05 + rnd2 * 0.09,
      }
    })
  }, [count])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {blobs.map((b, i) => (
        <div
          key={i}
          className="absolute bottom-[-160px] animate-floaty"
          style={{
            left: `${b.left}%`,
            width: b.size,
            height: b.size,
            opacity: b.opacity,
            animationDelay: `${b.delay}s`,
            animationDuration: `${b.duration}s`,
          }}
        >
          <Pepe mood={b.mood} className="h-full w-full" />
        </div>
      ))}
    </div>
  )
}
