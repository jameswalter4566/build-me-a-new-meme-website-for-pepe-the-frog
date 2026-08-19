import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Manifesto from './components/Manifesto'
import MemeGallery from './components/MemeGallery'
import MemeGenerator from './components/MemeGenerator'
import Pepenomics from './components/Pepenomics'
import Roadmap from './components/Roadmap'
import Community from './components/Community'

export default function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Manifesto />
        <MemeGallery />
        <MemeGenerator />
        <Pepenomics />
        <Roadmap />
        <Community />
      </main>
    </div>
  )
}
