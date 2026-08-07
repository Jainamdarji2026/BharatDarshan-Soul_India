import { useState } from 'react'

const destinations = [
  {
    id: 1,
    name: 'Taj Mahal',
    state: 'Uttar Pradesh',
    category: 'Heritage',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&h=400&fit=crop&auto=format',
    description: 'A timeless symbol of love, this ivory-white marble mausoleum is one of the seven wonders of the world.',
    season: 'Oct – Mar',
    rating: 4.9,
    badge: 'UNESCO',
    familyFriendly: true,
    activities: ['Photography', 'Heritage Walk', 'Sunrise View'],
  },
  {
    id: 2,
    name: 'Ranthambore',
    state: 'Rajasthan',
    category: 'Wildlife',
    image: 'https://images.unsplash.com/photo-1549366021-9f761d040a84?w=600&h=400&fit=crop&auto=format',
    description: 'One of India\'s largest national parks, famous for Bengal tigers and medieval fort ruins.',
    season: 'Nov – May',
    rating: 4.7,
    badge: 'Tiger Reserve',
    familyFriendly: true,
    activities: ['Jungle Safari', 'Wildlife Photography', 'Bird Watching'],
  },
  {
    id: 3,
    name: 'Kerala Backwaters',
    state: 'Kerala',
    category: 'Eco Tourism',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&h=400&fit=crop&auto=format',
    description: 'A network of serene lagoons, lakes, and canals running parallel to the Arabian Sea coast.',
    season: 'Sep – Mar',
    rating: 4.8,
    badge: 'Top Pick',
    familyFriendly: true,
    activities: ['Houseboat', 'Kayaking', 'Village Walk'],
  },
  {
    id: 4,
    name: 'Manali',
    state: 'Himachal Pradesh',
    category: 'Adventure',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&h=400&fit=crop&auto=format',
    description: 'Nestled in the Beas river valley, a gateway to the Himalayas with breathtaking snow-capped peaks.',
    season: 'Mar – Jun, Dec – Feb',
    rating: 4.6,
    badge: 'Adventure',
    familyFriendly: true,
    activities: ['Skiing', 'Trekking', 'Paragliding', 'River Rafting'],
  },
  {
    id: 5,
    name: 'Goa Beaches',
    state: 'Goa',
    category: 'Beach',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&h=400&fit=crop&auto=format',
    description: 'Golden sands, turquoise waters, vibrant nightlife and Portuguese colonial architecture.',
    season: 'Nov – Feb',
    rating: 4.5,
    badge: 'Popular',
    familyFriendly: true,
    activities: ['Water Sports', 'Surfing', 'Beach Shacks', 'Heritage Walk'],
  },
  {
    id: 6,
    name: 'Varanasi',
    state: 'Uttar Pradesh',
    category: 'Spiritual',
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=600&h=400&fit=crop&auto=format',
    description: 'One of the world\'s oldest cities and Hinduism\'s most sacred place on the banks of the Ganges.',
    season: 'Oct – Mar',
    rating: 4.7,
    badge: 'Ancient City',
    familyFriendly: false,
    activities: ['Ganga Aarti', 'Boat Ride', 'Temple Tour', 'Yoga'],
  },
  {
    id: 7,
    name: 'Kaziranga',
    state: 'Assam',
    category: 'Wildlife',
    image: 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?w=600&h=400&fit=crop&auto=format',
    description: 'Home to two-thirds of the world\'s great one-horned rhinoceroses, a UNESCO World Heritage Site.',
    season: 'Nov – Apr',
    rating: 4.8,
    badge: 'UNESCO',
    familyFriendly: true,
    activities: ['Jeep Safari', 'Elephant Safari', 'Bird Watching'],
  },
  {
    id: 8,
    name: 'Darjeeling',
    state: 'West Bengal',
    category: 'Hill Station',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop&auto=format',
    description: 'The "Queen of Hills" with stunning Himalayan views, tea gardens, and the famous Toy Train.',
    season: 'Mar – May, Sep – Nov',
    rating: 4.6,
    badge: 'Heritage Train',
    familyFriendly: true,
    activities: ['Tea Garden Tour', 'Toy Train', 'Trekking', 'Sunrise at Tiger Hill'],
  },
]

const filters = ['All', 'Heritage', 'Wildlife', 'Adventure', 'Beach', 'Spiritual', 'Eco Tourism', 'Hill Station']

const badgeColor: Record<string, { bg: string; color: string }> = {
  UNESCO: { bg: '#eff6ff', color: '#1d4ed8' },
  'Tiger Reserve': { bg: '#f0fdf4', color: '#15803d' },
  'Top Pick': { bg: '#fff7ed', color: '#c2410c' },
  Adventure: { bg: '#fdf4ff', color: '#7e22ce' },
  Popular: { bg: '#fff1f2', color: '#be123c' },
  'Ancient City': { bg: '#fefce8', color: '#a16207' },
  'Heritage Train': { bg: '#f0f9ff', color: '#0369a1' },
}

export default function Destinations() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = activeFilter === 'All' ? destinations : destinations.filter(d => d.category === activeFilter)

  return (
    <section id="destinations" style={{ padding: '80px 0', background: '#FFFBF5' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p style={{ fontSize: 12, color: '#ea580c', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 8 }}>
              Discover India
            </p>
            <h2
              className="leading-tight"
              style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 700, color: '#1a1208' }}
            >
              Popular Destinations
            </h2>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 font-semibold no-underline"
            style={{ color: '#ea580c', fontSize: 14 }}
          >
            View all destinations
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-8 overflow-x-auto hide-scrollbar pb-2">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className="flex-shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-all duration-200"
              style={{
                background: activeFilter === f ? '#ea580c' : '#fff',
                color: activeFilter === f ? '#fff' : '#374151',
                border: `1.5px solid ${activeFilter === f ? '#ea580c' : '#e5e7eb'}`,
                boxShadow: activeFilter === f ? '0 4px 15px rgba(234,88,12,0.3)' : 'none',
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map(dest => {
            const badge = badgeColor[dest.badge] || { bg: '#f5f5f5', color: '#555' }
            return (
              <div
                key={dest.id}
                className="card-hover rounded-2xl overflow-hidden"
                style={{ background: '#fff', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}
              >
                {/* Image */}
                <div className="img-zoom relative overflow-hidden" style={{ height: 200 }}>
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover"
                    style={{ background: '#e5e7eb' }}
                  />
                  <div className="absolute top-3 left-3">
                    <span
                      className="px-2.5 py-1 rounded-full text-xs font-semibold"
                      style={{ background: badge.bg, color: badge.color }}
                    >
                      {dest.badge}
                    </span>
                  </div>
                  {dest.familyFriendly && (
                    <div className="absolute top-3 right-3">
                      <span
                        className="px-2 py-1 rounded-full text-xs font-semibold"
                        style={{ background: 'rgba(255,255,255,0.9)', color: '#059669' }}
                      >
                        👨‍👩‍👧 Family
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold leading-tight" style={{ fontSize: 16, color: '#1a1208', fontFamily: 'Playfair Display, serif' }}>
                        {dest.name}
                      </h3>
                      <p style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>📍 {dest.state}</p>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0 ml-2">
                      <span style={{ color: '#f59e0b', fontSize: 13 }}>★</span>
                      <span style={{ fontSize: 13, fontWeight: 600, color: '#1a1208' }}>{dest.rating}</span>
                    </div>
                  </div>
                  <p style={{ fontSize: 13, color: '#4b5563', lineHeight: 1.5, marginBottom: 12 }}>
                    {dest.description.length > 90 ? dest.description.slice(0, 90) + '…' : dest.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {dest.activities.slice(0, 2).map(a => (
                      <span
                        key={a}
                        className="px-2 py-0.5 rounded-md text-xs"
                        style={{ background: '#fff7ed', color: '#c2410c' }}
                      >
                        {a}
                      </span>
                    ))}
                    {dest.activities.length > 2 && (
                      <span className="px-2 py-0.5 rounded-md text-xs" style={{ background: '#f3f4f6', color: '#6b7280' }}>
                        +{dest.activities.length - 2} more
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <span style={{ fontSize: 11, color: '#9ca3af' }}>🗓 Best: {dest.season}</span>
                    <button
                      className="px-4 py-1.5 rounded-xl text-xs font-semibold text-white transition-transform hover:scale-105"
                      style={{ background: 'linear-gradient(135deg, #ea580c, #f97316)' }}
                    >
                      Explore More
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
