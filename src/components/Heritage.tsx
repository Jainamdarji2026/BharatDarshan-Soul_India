const heritageItems = [
  {
    name: 'Taj Mahal',
    location: 'Agra, Uttar Pradesh',
    year: '1983',
    type: 'Cultural',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=500&h=350&fit=crop&auto=format',
    desc: 'The epitome of Mughal architecture, built by Emperor Shah Jahan in memory of his wife.',
  },
  {
    name: 'Ajanta Caves',
    location: 'Aurangabad, Maharashtra',
    year: '1983',
    type: 'Cultural',
    image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=500&h=350&fit=crop&auto=format',
    desc: '2nd century BCE rock-cut Buddhist cave monuments with extraordinary frescoes and sculptures.',
  },
  {
    name: 'Kaziranga National Park',
    location: 'Assam',
    year: '1985',
    type: 'Natural',
    image: 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?w=500&h=350&fit=crop&auto=format',
    desc: 'Home to two-thirds of the world\'s great one-horned rhinoceroses and diverse wildlife.',
  },
  {
    name: 'Hampi',
    location: 'Karnataka',
    year: '1986',
    type: 'Cultural',
    image: 'https://images.unsplash.com/photo-1580288348234-af7ef54ef6c9?w=500&h=350&fit=crop&auto=format',
    desc: 'Ruins of the magnificent Vijayanagara Empire, a center of Hindu culture in medieval South India.',
  },
  {
    name: 'Sundarbans',
    location: 'West Bengal',
    year: '1987',
    type: 'Natural',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=350&fit=crop&auto=format',
    desc: "World's largest mangrove forest, home to the Royal Bengal Tiger and rich biodiversity.",
  },
  {
    name: 'Jaipur Old City',
    location: 'Rajasthan',
    year: '2019',
    type: 'Cultural',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed31011?w=500&h=350&fit=crop&auto=format',
    desc: 'The Pink City — a planned 18th-century walled city with a vibrant bazaar and royal palaces.',
  },
]

export default function Heritage() {
  return (
    <section id="heritage" style={{ padding: '80px 0', background: '#F5F0E8' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span
                className="px-3 py-1 rounded-full text-xs font-bold"
                style={{ background: '#1d4ed8', color: '#fff' }}
              >
                🏛️ UNESCO
              </span>
              <p style={{ fontSize: 12, color: '#ea580c', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                42 Inscribed Sites
              </p>
            </div>
            <h2
              style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 700, color: '#1a1208' }}
            >
              UNESCO Heritage Sites
            </h2>
            <p style={{ color: '#6b7280', marginTop: 8, maxWidth: 480 }}>
              India has 42 UNESCO World Heritage Sites — among the highest in the world
            </p>
          </div>
          <a href="#" className="inline-flex items-center gap-2 font-semibold no-underline" style={{ color: '#ea580c', fontSize: 14 }}>
            All 42 Sites
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {heritageItems.map(item => (
            <div
              key={item.name}
              className="card-hover rounded-2xl overflow-hidden"
              style={{ background: '#fff', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}
            >
              <div className="img-zoom relative overflow-hidden" style={{ height: 220 }}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                  style={{ background: '#e5e7eb' }}
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span
                    className="px-2.5 py-1 rounded-full text-xs font-bold"
                    style={{ background: '#1d4ed8', color: '#fff' }}
                  >
                    UNESCO {item.year}
                  </span>
                  <span
                    className="px-2.5 py-1 rounded-full text-xs font-bold"
                    style={{ background: item.type === 'Natural' ? '#15803d' : '#92400e', color: '#fff' }}
                  >
                    {item.type}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3
                  style={{ fontFamily: 'Playfair Display, serif', fontSize: 20, fontWeight: 700, color: '#1a1208', marginBottom: 4 }}
                >
                  {item.name}
                </h3>
                <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 10 }}>📍 {item.location}</p>
                <p style={{ fontSize: 13, color: '#4b5563', lineHeight: 1.6, marginBottom: 14 }}>{item.desc}</p>
                <button
                  className="w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
                  style={{ background: '#eff6ff', color: '#1d4ed8', border: '1.5px solid #bfdbfe' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#1d4ed8'; e.currentTarget.style.color = '#fff' }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#eff6ff'; e.currentTarget.style.color = '#1d4ed8' }}
                >
                  Discover This Site
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
