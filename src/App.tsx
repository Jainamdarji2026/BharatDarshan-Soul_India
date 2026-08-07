import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Destinations from './components/Destinations'
import Categories from './components/Categories'
import StatesSection from './components/StatesSection'
import Festivals from './components/Festivals'
import Heritage from './components/Heritage'
import Gallery from './components/Gallery'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'
import ExploreNearby from './components/ExploreNearby'

export default function App() {
  const [page, setPage] = useState<'home' | 'map'>('home')

  return (
    <div className="min-h-screen" style={{ background: '#FFFBF5', fontFamily: 'DM Sans, system-ui, sans-serif' }}>
      {page === 'map' ? (
        <ExploreNearby onBack={() => setPage('home')} />
      ) : (
        <>
          <Navbar onMapClick={() => setPage('map')} />
          <Hero />
          <Stats />
          <Destinations />
          <Categories />
          <StatesSection />
          <Festivals />
          <Heritage />
          <Gallery />
          <Newsletter />
          <Footer />
        </>
      )}
    </div>
  )
}
