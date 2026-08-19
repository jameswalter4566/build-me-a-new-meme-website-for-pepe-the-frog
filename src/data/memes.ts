import type { PepeMood } from '../components/Pepe'

export type Meme = {
  id: string
  title: string
  caption: string
  mood: PepeMood
  tag: string
}

export const memes: Meme[] = [
  {
    id: 'feels-good',
    title: 'Feels Good Man',
    caption: 'when the meme is Pepe and the vibe is everything',
    mood: 'happy',
    tag: 'classic',
  },
  {
    id: 'smug-pepe',
    title: 'Smug Pepe',
    caption: 'you doubted Pepe Everything. anyway.',
    mood: 'smug',
    tag: 'reaction',
  },
  {
    id: 'feels-bad',
    title: 'Feels Bad Man',
    caption: 'me refreshing the chart at 3am',
    mood: 'sad',
    tag: 'mood',
  },
  {
    id: 'cool-pepe',
    title: 'Deal With It',
    caption: 'built different. built green.',
    mood: 'cool',
    tag: 'flex',
  },
  {
    id: 'rich-pepe',
    title: 'Rare Pepe',
    caption: 'this one is not for sale (it is priceless)',
    mood: 'rich',
    tag: 'rare',
  },
  {
    id: 'love-pepe',
    title: 'Pepe In Love',
    caption: 'me every time I look at Pepe Everything',
    mood: 'love',
    tag: 'wholesome',
  },
  {
    id: 'angy-pepe',
    title: 'Angy Pepe',
    caption: 'when someone says frogs cant be everything',
    mood: 'angry',
    tag: 'reaction',
  },
  {
    id: 'classic-pepe',
    title: 'OG Pepe',
    caption: 'the original. accept no substitutes.',
    mood: 'classic',
    tag: 'classic',
  },
]

export const captionSuggestions: string[] = [
  'FEELS GOOD MAN',
  'PEPE EVERYTHING',
  'ONE OF US',
  'RARE PEPE',
  'ITS FREE REAL ESTATE',
  'FROG SZN',
  'GM FROGS',
  'HODL',
  'TO THE POND',
  'STILL EARLY',
  'WAGMI',
  'BUILT DIFFERENT',
]
