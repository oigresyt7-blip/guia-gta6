import Header from './components/Header'
import Hero from './components/Hero'
import StatsBar from './components/StatsBar'
import NewsSection from './components/NewsSection'
import MapSection from './components/MapSection'
import GuidesSection from './components/GuidesSection'
import DatabaseSection from './components/DatabaseSection'
import CharactersSection from './components/CharactersSection'
import CommunitySection from './components/CommunitySection'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

export default function App() {
  return (
    <div
      style={{
        fontFamily: "'Inter', sans-serif",
        background: '#07070A',
        color: '#F5F5F7',
        minHeight: '100vh',
        overflowX: 'hidden',
      }}
    >
      <Header />
      <main>
        <Hero />
        <StatsBar />
        <NewsSection />
        <MapSection />
        <GuidesSection />
        <DatabaseSection />
        <CharactersSection />
        <CommunitySection />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
