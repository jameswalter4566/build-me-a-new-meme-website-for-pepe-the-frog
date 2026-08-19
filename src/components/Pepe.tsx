import { forwardRef } from 'react'

export type PepeMood =
  | 'classic'
  | 'happy'
  | 'smug'
  | 'sad'
  | 'cool'
  | 'rich'
  | 'love'
  | 'angry'

type PepeProps = {
  mood?: PepeMood
  className?: string
  title?: string
}

/**
 * A hand-built, recognizable Pepe the Frog face rendered as pure SVG.
 * No external image assets — expression changes with the `mood` prop.
 */
const Pepe = forwardRef<SVGSVGElement, PepeProps>(function Pepe(
  { mood = 'classic', className, title },
  ref,
) {
  const face = '#7ec73a'
  const faceDark = '#386e14'
  const lips = '#b0584c'
  const lipsDark = '#5a2b25'

  // Pupil offset by mood (looking direction)
  const look: Record<PepeMood, { dx: number; dy: number }> = {
    classic: { dx: 4, dy: 3 },
    happy: { dx: 0, dy: -2 },
    smug: { dx: -6, dy: 4 },
    sad: { dx: 0, dy: 8 },
    cool: { dx: 0, dy: 0 },
    rich: { dx: 0, dy: 0 },
    love: { dx: 0, dy: -1 },
    angry: { dx: 0, dy: 6 },
  }
  const { dx, dy } = look[mood]

  const showShades = mood === 'cool' || mood === 'rich'

  return (
    <svg
      ref={ref}
      viewBox="0 0 240 240"
      className={className}
      role="img"
      aria-label={title ?? `Pepe ${mood}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {title ? <title>{title}</title> : null}

      {/* Head */}
      <ellipse cx="120" cy="150" rx="100" ry="82" fill={face} stroke={faceDark} strokeWidth="7" />
      {/* Eye bumps */}
      <ellipse cx="74" cy="72" rx="44" ry="46" fill={face} stroke={faceDark} strokeWidth="7" />
      <ellipse cx="166" cy="72" rx="44" ry="46" fill={face} stroke={faceDark} strokeWidth="7" />
      {/* cover the seam between bumps and head */}
      <rect x="40" y="70" width="160" height="70" fill={face} />

      {/* Eyeballs */}
      <circle cx="76" cy="78" r="31" fill="#ffffff" stroke={faceDark} strokeWidth="4" />
      <circle cx="164" cy="78" r="31" fill="#ffffff" stroke={faceDark} strokeWidth="4" />

      {/* Pupils */}
      {mood === 'love' ? (
        <>
          <path d={heart(76 + dx, 80 + dy)} fill="#e23b5a" />
          <path d={heart(164 + dx, 80 + dy)} fill="#e23b5a" />
        </>
      ) : (
        <>
          <circle cx={76 + dx} cy={80 + dy} r="12" fill="#111" />
          <circle cx={164 + dx} cy={80 + dy} r="12" fill="#111" />
          <circle cx={76 + dx + 4} cy={80 + dy - 4} r="3.5" fill="#fff" />
          <circle cx={164 + dx + 4} cy={80 + dy - 4} r="3.5" fill="#fff" />
        </>
      )}

      {/* Eyelids / brows by mood */}
      {mood === 'smug' && (
        <>
          <path d="M46 74 Q76 62 106 74" fill={face} stroke={faceDark} strokeWidth="4" />
          <path d="M134 74 Q164 62 194 74" fill={face} stroke={faceDark} strokeWidth="4" />
          <path d="M45 62 Q76 52 107 62" fill="none" stroke={faceDark} strokeWidth="6" strokeLinecap="round" />
          <path d="M133 62 Q164 52 195 62" fill="none" stroke={faceDark} strokeWidth="6" strokeLinecap="round" />
        </>
      )}
      {mood === 'angry' && (
        <>
          <path d="M44 58 L104 74" fill="none" stroke={faceDark} strokeWidth="8" strokeLinecap="round" />
          <path d="M196 58 L136 74" fill="none" stroke={faceDark} strokeWidth="8" strokeLinecap="round" />
        </>
      )}
      {(mood === 'classic' || mood === 'happy' || mood === 'sad' || mood === 'love') && (
        <>
          <path d="M46 76 Q76 56 106 76" fill="none" stroke={faceDark} strokeWidth="9" strokeLinecap="round" />
          <path d="M134 76 Q164 56 194 76" fill="none" stroke={faceDark} strokeWidth="9" strokeLinecap="round" />
        </>
      )}

      {/* Sunglasses */}
      {showShades && (
        <g>
          <rect x="40" y="60" width="72" height="40" rx="10" fill="#0c0c0c" />
          <rect x="128" y="60" width="72" height="40" rx="10" fill="#0c0c0c" />
          <rect x="108" y="72" width="24" height="9" fill="#0c0c0c" />
          <path d="M112 66 L150 66" stroke="#7ec73a" strokeWidth="3" opacity="0.35" />
          <path d="M48 66 L86 66" stroke="#7ec73a" strokeWidth="3" opacity="0.35" />
        </g>
      )}

      {/* Nostrils */}
      <ellipse cx="104" cy="150" rx="5" ry="7" fill={faceDark} />
      <ellipse cx="136" cy="150" rx="5" ry="7" fill={faceDark} />

      {/* Mouth by mood */}
      {mood === 'sad' ? (
        <path
          d="M62 196 Q120 168 178 196"
          fill="none"
          stroke={lipsDark}
          strokeWidth="9"
          strokeLinecap="round"
        />
      ) : mood === 'happy' ? (
        <>
          <path
            d="M48 168 Q120 158 192 168 Q168 214 120 214 Q72 214 48 168 Z"
            fill={lips}
            stroke={faceDark}
            strokeWidth="6"
          />
          <path d="M56 172 Q120 194 184 172" fill={lipsDark} />
        </>
      ) : mood === 'angry' ? (
        <path
          d="M60 182 Q120 200 180 182"
          fill="none"
          stroke={lipsDark}
          strokeWidth="9"
          strokeLinecap="round"
        />
      ) : (
        <>
          <path
            d="M52 168 Q120 158 188 168 Q168 202 120 202 Q72 202 52 168 Z"
            fill={lips}
            stroke={faceDark}
            strokeWidth="6"
          />
          <path
            d="M60 172 Q120 188 180 172"
            fill="none"
            stroke={lipsDark}
            strokeWidth="5"
            strokeLinecap="round"
          />
        </>
      )}

      {/* Tear for sad */}
      {mood === 'sad' && (
        <path d="M64 96 q-9 22 0 30 q9 -8 0 -30 Z" fill="#7fd4ff" stroke="#3aa0d6" strokeWidth="2" />
      )}
    </svg>
  )
})

export default Pepe

function heart(cx: number, cy: number): string {
  const s = 11
  return `M ${cx} ${cy + s * 0.35}
    C ${cx} ${cy - s * 0.2}, ${cx - s} ${cy - s * 0.55}, ${cx - s} ${cy - s * 0.05}
    C ${cx - s} ${cy + s * 0.45}, ${cx} ${cy + s * 0.75}, ${cx} ${cy + s}
    C ${cx} ${cy + s * 0.75}, ${cx + s} ${cy + s * 0.45}, ${cx + s} ${cy - s * 0.05}
    C ${cx + s} ${cy - s * 0.55}, ${cx} ${cy - s * 0.2}, ${cx} ${cy + s * 0.35} Z`
}
