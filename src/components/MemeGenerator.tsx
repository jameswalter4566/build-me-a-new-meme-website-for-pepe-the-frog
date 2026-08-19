import { useRef, useState } from 'react'
import Pepe, { type PepeMood } from './Pepe'
import { captionSuggestions } from '../data/memes'

const moodOptions: { mood: PepeMood; label: string }[] = [
  { mood: 'classic', label: 'OG' },
  { mood: 'happy', label: 'Feels Good' },
  { mood: 'smug', label: 'Smug' },
  { mood: 'sad', label: 'Feels Bad' },
  { mood: 'cool', label: 'Cool' },
  { mood: 'rich', label: 'Rare' },
  { mood: 'love', label: 'In Love' },
  { mood: 'angry', label: 'Angy' },
]

type Bg = { id: string; label: string; css: string; stops: [number, string][] }

const backgrounds: Bg[] = [
  { id: 'swamp', label: 'Swamp', css: 'linear-gradient(160deg,#294a17,#0b0f0a)', stops: [[0, '#294a17'], [1, '#0b0f0a']] },
  { id: 'lime', label: 'Lime', css: 'linear-gradient(160deg,#9fdb64,#386e14)', stops: [[0, '#9fdb64'], [1, '#386e14']] },
  { id: 'sunset', label: 'Sunset', css: 'linear-gradient(160deg,#ff8a3d,#c0392b)', stops: [[0, '#ff8a3d'], [1, '#c0392b']] },
  { id: 'vapor', label: 'Vapor', css: 'linear-gradient(160deg,#7b2ff7,#f107a3)', stops: [[0, '#7b2ff7'], [1, '#f107a3']] },
  { id: 'sky', label: 'Sky', css: 'linear-gradient(160deg,#38bdf8,#1e3a8a)', stops: [[0, '#38bdf8'], [1, '#1e3a8a']] },
  { id: 'gold', label: 'Gold', css: 'linear-gradient(160deg,#ffe259,#b8860b)', stops: [[0, '#ffe259'], [1, '#b8860b']] },
]

export default function MemeGenerator() {
  const [mood, setMood] = useState<PepeMood>('happy')
  const [top, setTop] = useState('PEPE')
  const [bottom, setBottom] = useState('EVERYTHING')
  const [bg, setBg] = useState<Bg>(backgrounds[0])
  const svgRef = useRef<SVGSVGElement | null>(null)
  const [downloading, setDownloading] = useState(false)

  const surprise = () => {
    const rand = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)]
    setTop(rand(captionSuggestions))
    setBottom(rand(captionSuggestions))
    setMood(moodOptions[Math.floor(Math.random() * moodOptions.length)].mood)
    setBg(backgrounds[Math.floor(Math.random() * backgrounds.length)])
  }

  const download = async () => {
    const svg = svgRef.current
    if (!svg) return
    setDownloading(true)
    try {
      await (document as Document & { fonts?: FontFaceSet }).fonts?.ready

      const size = 1000
      const canvas = document.createElement('canvas')
      canvas.width = size
      canvas.height = size
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      // Background
      const grad = ctx.createLinearGradient(0, 0, size * 0.35, size)
      bg.stops.forEach(([o, c]) => grad.addColorStop(o, c))
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, size, size)

      // Rasterize the Pepe SVG
      const clone = svg.cloneNode(true) as SVGSVGElement
      clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
      const svgStr = new XMLSerializer().serializeToString(clone)
      const svgUrl = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgStr)))

      await new Promise<void>((resolve, reject) => {
        const img = new Image()
        img.onload = () => {
          const pw = size * 0.72
          ctx.drawImage(img, (size - pw) / 2, (size - pw) / 2 + 10, pw, pw)
          resolve()
        }
        img.onerror = () => reject(new Error('svg load failed'))
        img.src = svgUrl
      })

      drawMemeText(ctx, top.toUpperCase(), size, 'top')
      drawMemeText(ctx, bottom.toUpperCase(), size, 'bottom')

      const link = document.createElement('a')
      link.download = `pepe-everything-${Date.now()}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
    } finally {
      setDownloading(false)
    }
  }

  return (
    <section id="generator" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-center text-center">
          <span className="chip">mint your feelings</span>
          <h2 className="section-title mt-4">Pepe Meme Generator</h2>
          <p className="mt-4 max-w-2xl text-lg text-pepe-100/75">
            Pick a mood, drop a caption, choose a vibe, and download your very own
            rare Pepe. 100% free, 100% frog.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          {/* Preview */}
          <div className="flex flex-col items-center">
            <div
              className="relative flex aspect-square w-full max-w-lg select-none items-center justify-center overflow-hidden rounded-3xl border-4 border-swamp-700 shadow-2xl"
              style={{ background: bg.css, containerType: 'inline-size' }}
            >
              <MemeText position="top" text={top} />
              <Pepe ref={svgRef} mood={mood} className="h-[62%] w-[62%] drop-shadow-2xl" />
              <MemeText position="bottom" text={bottom} />
            </div>
            <button
              onClick={download}
              disabled={downloading}
              className="btn-primary mt-6 w-full max-w-lg disabled:opacity-60"
            >
              {downloading ? 'Cooking…' : '⬇ Download My Rare Pepe'}
            </button>
          </div>

          {/* Controls */}
          <div className="card space-y-6 p-6 sm:p-8">
            <div>
              <label className="mb-2 block text-sm font-bold uppercase tracking-wide text-pepe-200">
                Top text
              </label>
              <input
                value={top}
                onChange={(e) => setTop(e.target.value)}
                maxLength={40}
                placeholder="Top caption"
                className="w-full rounded-xl border border-pepe-500/30 bg-swamp-900 px-4 py-3 text-pepe-50 outline-none focus:border-pepe-400"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-bold uppercase tracking-wide text-pepe-200">
                Bottom text
              </label>
              <input
                value={bottom}
                onChange={(e) => setBottom(e.target.value)}
                maxLength={40}
                placeholder="Bottom caption"
                className="w-full rounded-xl border border-pepe-500/30 bg-swamp-900 px-4 py-3 text-pepe-50 outline-none focus:border-pepe-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold uppercase tracking-wide text-pepe-200">
                Pepe mood
              </label>
              <div className="grid grid-cols-4 gap-2">
                {moodOptions.map((m) => (
                  <button
                    key={m.mood}
                    onClick={() => setMood(m.mood)}
                    title={m.label}
                    className={`flex flex-col items-center gap-1 rounded-xl border p-2 transition ${
                      mood === m.mood
                        ? 'border-pepe-400 bg-pepe-500/15'
                        : 'border-pepe-500/20 hover:border-pepe-400/60'
                    }`}
                  >
                    <Pepe mood={m.mood} className="h-10 w-10" />
                    <span className="text-[10px] font-semibold uppercase text-pepe-100/70">
                      {m.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold uppercase tracking-wide text-pepe-200">
                Background
              </label>
              <div className="flex flex-wrap gap-2">
                {backgrounds.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setBg(b)}
                    title={b.label}
                    className={`h-10 w-10 rounded-full border-2 transition ${
                      bg.id === b.id ? 'border-pepe-300 scale-110' : 'border-swamp-700'
                    }`}
                    style={{ background: b.css }}
                  />
                ))}
              </div>
            </div>

            <button onClick={surprise} className="btn-ghost w-full">
              🎲 Surprise Me
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function MemeText({ position, text }: { position: 'top' | 'bottom'; text: string }) {
  if (!text.trim()) return null
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 px-4 text-center ${
        position === 'top' ? 'top-3' : 'bottom-3'
      }`}
    >
      <span
        className="font-meme uppercase leading-none text-white"
        style={{
          fontSize: 'clamp(1.6rem, 7cqw, 3.2rem)',
          WebkitTextStroke: '2px #000',
          textShadow: '3px 3px 0 rgba(0,0,0,0.6)',
          wordBreak: 'break-word',
        }}
      >
        {text}
      </span>
    </div>
  )
}

function drawMemeText(
  ctx: CanvasRenderingContext2D,
  text: string,
  size: number,
  position: 'top' | 'bottom',
) {
  if (!text.trim()) return
  const maxWidth = size * 0.9
  let fontSize = Math.round(size * 0.11)
  const setFont = (fs: number) => (ctx.font = `${fs}px "Bangers", Impact, system-ui, sans-serif`)
  setFont(fontSize)

  // shrink to fit longest word
  const words = text.split(/\s+/)
  while (fontSize > 28 && words.some((w) => ctx.measureText(w).width > maxWidth)) {
    fontSize -= 2
    setFont(fontSize)
  }

  const lines = wrapText(ctx, text, maxWidth)
  ctx.textAlign = 'center'
  ctx.lineJoin = 'round'
  ctx.lineWidth = Math.max(6, fontSize * 0.12)
  ctx.strokeStyle = '#000'
  ctx.fillStyle = '#fff'

  const lineHeight = fontSize * 1.02
  const x = size / 2
  lines.forEach((line, i) => {
    let y: number
    if (position === 'top') {
      ctx.textBaseline = 'top'
      y = size * 0.025 + i * lineHeight
    } else {
      ctx.textBaseline = 'bottom'
      y = size * 0.975 - (lines.length - 1 - i) * lineHeight
    }
    ctx.strokeText(line, x, y)
    ctx.fillText(line, x, y)
  })
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/)
  const lines: string[] = []
  let current = ''
  for (const word of words) {
    const test = current ? `${current} ${word}` : word
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current)
      current = word
    } else {
      current = test
    }
  }
  if (current) lines.push(current)
  return lines
}
