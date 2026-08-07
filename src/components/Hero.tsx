import { useState, useEffect } from 'react'

const slides = [
  {
    id: 'taj',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1920&h=1080&fit=crop&auto=format',
    title: 'The Taj Mahal',
    subtitle: 'Agra, Uttar Pradesh',
    label: 'UNESCO World Heritage',
  },
  {
    id: 'rajasthan',
    image: 'https://images.unsplash.com/photo-1759387759149-2109e4fa3198?w=1920&h=1080&fit=crop&auto=format',
    title: 'Royal Rajasthan',
    subtitle: 'Land of Palaces & Kings',
    label: 'Heritage Tourism',
  },
  {
    id: 'kerala',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1920&h=1080&fit=crop&auto=format',
    title: 'Kerala Backwaters',
    subtitle: "God's Own Country",
    label: 'Eco Tourism',
  },
  {
    id: 'himalayas',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop&auto=format',
    title: 'The Great Himalayas',
    subtitle: 'Manali, Himachal Pradesh',
    label: 'Adventure Tourism',
  },
]

const categoryPlaces: Record<string, { name: string; state: string; img: string; tag: string }[]> = {
  Adventure: [
    { name: 'Rohtang Pass', state: 'Himachal Pradesh', img: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=300&h=200&fit=crop&auto=format', tag: 'Trekking' },
    { name: 'Rishikesh', state: 'Uttarakhand', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop&auto=format', tag: 'River Rafting' },
    { name: 'Auli', state: 'Uttarakhand', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop&auto=format', tag: 'Skiing' },
    { name: 'Andaman Islands', state: 'Andaman & Nicobar', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=300&h=200&fit=crop&auto=format', tag: 'Scuba Diving' },
    { name: 'Bir Billing', state: 'Himachal Pradesh', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop&auto=format', tag: 'Paragliding' },
    { name: 'Spiti Valley', state: 'Himachal Pradesh', img: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=300&h=200&fit=crop&auto=format', tag: 'Mountain Biking' },
  ],
  Heritage: [
    { name: 'Taj Mahal', state: 'Uttar Pradesh', img: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=300&h=200&fit=crop&auto=format', tag: 'UNESCO' },
    { name: 'Hampi', state: 'Karnataka', img: 'https://images.unsplash.com/photo-1580288348234-af7ef54ef6c9?w=300&h=200&fit=crop&auto=format', tag: 'UNESCO' },
    { name: 'Jaipur Old City', state: 'Rajasthan', img: 'https://images.unsplash.com/photo-1759387759149-2109e4fa3198?w=300&h=200&fit=crop&auto=format', tag: 'UNESCO' },
    { name: 'Ajanta Caves', state: 'Maharashtra', img: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=300&h=200&fit=crop&auto=format', tag: 'Rock-cut Caves' },
    { name: 'Red Fort', state: 'Delhi', img: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=300&h=200&fit=crop&auto=format', tag: 'Mughal Fort' },
    { name: 'Mehrangarh Fort', state: 'Rajasthan', img: 'https://images.unsplash.com/photo-1477587458883-47145ed31011?w=300&h=200&fit=crop&auto=format', tag: 'Fort' },
  ],
  Spiritual: [
    { name: 'Varanasi', state: 'Uttar Pradesh', img: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=300&h=200&fit=crop&auto=format', tag: 'Sacred City' },
    { name: 'Tirupati', state: 'Andhra Pradesh', img: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=300&h=200&fit=crop&auto=format', tag: 'Hindu Temple' },
    { name: 'Golden Temple', state: 'Punjab', img: 'https://images.unsplash.com/photo-1477587458883-47145ed31011?w=300&h=200&fit=crop&auto=format', tag: 'Sikh Gurudwara' },
    { name: 'Kedarnath', state: 'Uttarakhand', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop&auto=format', tag: 'Jyotirlinga' },
    { name: 'Ajmer Sharif', state: 'Rajasthan', img: 'https://images.unsplash.com/photo-1759387759149-2109e4fa3198?w=300&h=200&fit=crop&auto=format', tag: 'Dargah' },
    { name: 'Bodh Gaya', state: 'Bihar', img: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=300&h=200&fit=crop&auto=format', tag: 'Buddhist Site' },
  ],
  Wildlife: [
    { name: 'Ranthambore', state: 'Rajasthan', img: 'https://images.unsplash.com/photo-1549366021-9f761d040a84?w=300&h=200&fit=crop&auto=format', tag: 'Tiger Reserve' },
    { name: 'Kaziranga', state: 'Assam', img: 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?w=300&h=200&fit=crop&auto=format', tag: 'UNESCO Rhino Park' },
    { name: 'Jim Corbett', state: 'Uttarakhand', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop&auto=format', tag: "India's Oldest Park" },
    { name: 'Gir Forest', state: 'Gujarat', img: 'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=300&h=200&fit=crop&auto=format', tag: 'Asiatic Lions' },
    { name: 'Sundarbans', state: 'West Bengal', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop&auto=format', tag: 'Royal Bengal Tiger' },
    { name: 'Periyar', state: 'Kerala', img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=300&h=200&fit=crop&auto=format', tag: 'Elephant Reserve' },
  ],
  Beaches: [
    { name: 'Radhanagar Beach', state: 'Andaman', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=300&h=200&fit=crop&auto=format', tag: "Asia's Best Beach" },
    { name: 'Goa Beaches', state: 'Goa', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=300&h=200&fit=crop&auto=format', tag: 'Water Sports' },
    { name: 'Kovalam', state: 'Kerala', img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=300&h=200&fit=crop&auto=format', tag: 'Ayurveda + Beach' },
    { name: 'Varkala', state: 'Kerala', img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=300&h=200&fit=crop&auto=format', tag: 'Cliff Beach' },
    { name: 'Marina Beach', state: 'Tamil Nadu', img: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=300&h=200&fit=crop&auto=format', tag: "World's 2nd Longest" },
    { name: 'Gokarna', state: 'Karnataka', img: 'https://images.unsplash.com/photo-1580288348234-af7ef54ef6c9?w=300&h=200&fit=crop&auto=format', tag: 'Pristine Beach' },
  ],
  'Hill Stations': [
    { name: 'Shimla', state: 'Himachal Pradesh', img: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=300&h=200&fit=crop&auto=format', tag: 'Colonial Heritage' },
    { name: 'Munnar', state: 'Kerala', img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=300&h=200&fit=crop&auto=format', tag: 'Tea Gardens' },
    { name: 'Darjeeling', state: 'West Bengal', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop&auto=format', tag: 'Toy Train' },
    { name: 'Ooty', state: 'Tamil Nadu', img: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=300&h=200&fit=crop&auto=format', tag: 'Nilgiri Hills' },
    { name: 'Coorg', state: 'Karnataka', img: 'https://images.unsplash.com/photo-1580288348234-af7ef54ef6c9?w=300&h=200&fit=crop&auto=format', tag: 'Scotland of India' },
    { name: 'Gangtok', state: 'Sikkim', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop&auto=format', tag: 'Buddhist Culture' },
  ],
}

const categories = ['All', 'Adventure', 'Heritage', 'Spiritual', 'Wildlife', 'Beaches', 'Hill Stations']

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  useEffect(() => {
    const timer = setInterval(() => setCurrent(c => (c + 1) % slides.length), 5500)
    return () => clearInterval(timer)
  }, [])

  const slide = slides[current]
  const places = activeCategory !== 'All' ? categoryPlaces[activeCategory] || [] : []

  return (
    <section className="relative" style={{ minHeight: '100vh' }}>
      {/* Background slides */}
      {slides.map((s, i) => (
        <div
          key={s.id}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <img
            src={s.image}
            alt={s.title}
            className="w-full h-full object-cover"
            style={{ background: '#92400e' }}
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.05) 35%, rgba(0,0,0,0.65) 100%)' }}
          />
        </div>
      ))}

      {/* India flag stripe at top */}
      <div className="absolute top-0 left-0 right-0" style={{ height: 4, zIndex: 10, background: 'linear-gradient(to right, #FF9933 33%, #fff 33%, #fff 66%, #138808 66%)' }} />

      {/* Content */}
      <div
        className="relative z-10 flex flex-col justify-end px-6 max-w-7xl mx-auto"
        style={{ paddingTop: 72, paddingBottom: places.length ? 24 : 64, minHeight: '100vh' }}
      >
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
          {/* Label badge */}
          <div className="mb-4">
            <span
              className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase"
              style={{ background: 'rgba(255,153,51,0.25)', color: '#fdba74', border: '1px solid rgba(255,153,51,0.4)', backdropFilter: 'blur(8px)' }}
            >
              {slide.label}
            </span>
          </div>

          <h1
            className="text-shadow mb-2 leading-none"
            style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(44px, 7.5vw, 96px)', fontWeight: 800, color: '#fff' }}
          >
            {slide.title}
          </h1>
          <p
            className="text-shadow mb-8"
            style={{ fontSize: 'clamp(15px, 2vw, 21px)', color: 'rgba(255,255,255,0.8)', fontWeight: 300 }}
          >
            {slide.subtitle}
          </p>

          {/* Search bar */}
          <div
            className="w-full max-w-3xl rounded-2xl p-2 flex items-center gap-2"
            style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.3)' }}
          >
            <div className="flex-1 min-w-0 flex items-center gap-3 px-4">
              <svg width="20" height="20" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder="Search destinations, states, experiences..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-transparent outline-none text-sm py-2"
                style={{ color: '#fff' }}
              />
            </div>
            <button
              className="px-6 py-3 rounded-xl text-sm font-semibold text-white transition-transform duration-200 hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #ea580c, #f97316)', boxShadow: '0 4px 20px rgba(234,88,12,0.5)' }}
            >
              Explore
            </button>
          </div>

          {/* Category chips */}
          <div className="flex gap-2 mt-4 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200"
                style={{
                  background: activeCategory === cat ? 'rgba(234,88,12,0.9)' : 'rgba(255,255,255,0.15)',
                  color: activeCategory === cat ? '#fff' : 'rgba(255,255,255,0.85)',
                  border: `1px solid ${activeCategory === cat ? 'rgba(234,88,12,0.5)' : 'rgba(255,255,255,0.25)'}`,
                  backdropFilter: 'blur(8px)',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Category places panel */}
          {places.length > 0 && (
            <div
              className="mt-5 rounded-2xl overflow-hidden"
              style={{ background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.15)' }}
            >
              <div className="px-5 pt-4 pb-3 flex items-center justify-between">
                <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  Top {activeCategory} Destinations
                </p>
                <a
                  href="#destinations"
                  style={{ fontSize: 11, color: '#fb923c', fontWeight: 600 }}
                  className="no-underline"
                  onClick={() => setActiveCategory('All')}
                >
                  View all →
                </a>
              </div>
              <div className="flex gap-3 px-4 pb-4 overflow-x-auto hide-scrollbar">
                {places.map(place => (
                  <div
                    key={place.name}
                    className="flex-shrink-0 rounded-xl overflow-hidden cursor-pointer card-hover"
                    style={{ width: 140, background: '#111' }}
                  >
                    <div className="relative overflow-hidden" style={{ height: 86 }}>
                      <img
                        src={place.img}
                        alt={place.name}
                        className="w-full h-full object-cover"
                        style={{ background: '#333' }}
                      />
                      <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)' }} />
                      <span
                        className="absolute bottom-1.5 left-2 text-white"
                        style={{ fontSize: 9, fontWeight: 700, textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}
                      >
                        {place.tag}
                      </span>
                    </div>
                    <div className="px-3 py-2.5">
                      <p style={{ fontSize: 12, fontWeight: 700, color: '#fff', lineHeight: 1.3 }}>{place.name}</p>
                      <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>📍 {place.state}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-5 right-8 z-10 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className="rounded-full transition-all duration-300"
            style={{ width: i === current ? 28 : 8, height: 8, background: i === current ? '#FF9933' : 'rgba(255,255,255,0.4)' }}
          />
        ))}
      </div>
    </section>
  )
}
