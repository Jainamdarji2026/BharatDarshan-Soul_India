const categories = [
  {
    icon: '🏔️',
    title: 'Adventure',
    count: 35,
    desc: 'Trekking, rafting, paragliding & more',
    color: '#7c3aed',
    bg: '#fdf4ff',
    border: '#e9d5ff',
  },
  {
    icon: '🛕',
    title: 'Spiritual',
    count: 48,
    desc: 'Temples, monasteries & sacred rivers',
    color: '#b45309',
    bg: '#fefce8',
    border: '#fde68a',
  },
  {
    icon: '🐯',
    title: 'Wildlife',
    count: 22,
    desc: 'National parks, tiger reserves & safaris',
    color: '#065f46',
    bg: '#f0fdf4',
    border: '#a7f3d0',
  },
  {
    icon: '🏛️',
    title: 'Heritage',
    count: 42,
    desc: 'UNESCO sites, forts & ancient monuments',
    color: '#1d4ed8',
    bg: '#eff6ff',
    border: '#bfdbfe',
  },
  {
    icon: '🌊',
    title: 'Beaches',
    count: 18,
    desc: 'Golden sands, water sports & sunsets',
    color: '#0369a1',
    bg: '#f0f9ff',
    border: '#bae6fd',
  },
  {
    icon: '⛰️',
    title: 'Hill Stations',
    count: 28,
    desc: 'Misty peaks, tea gardens & cool retreats',
    color: '#15803d',
    bg: '#f7fee7',
    border: '#bbf7d0',
  },
  {
    icon: '🎭',
    title: 'Culture',
    count: 56,
    desc: 'Folk art, classical dance & tribal heritage',
    color: '#be185d',
    bg: '#fdf2f8',
    border: '#fbcfe8',
  },
  {
    icon: '🍛',
    title: 'Food Tourism',
    count: 14,
    desc: 'Spice trails, street food & regional cuisine',
    color: '#c2410c',
    bg: '#fff7ed',
    border: '#fed7aa',
  },
  {
    icon: '🌿',
    title: 'Eco Tourism',
    count: 19,
    desc: 'Forest stays, mangroves & nature camps',
    color: '#166534',
    bg: '#f0fdf4',
    border: '#bbf7d0',
  },
  {
    icon: '🎪',
    title: 'Festivals',
    count: 31,
    desc: 'Diwali, Holi, Pushkar Fair & Kumbh Mela',
    color: '#92400e',
    bg: '#fffbeb',
    border: '#fde68a',
  },
  {
    icon: '🚤',
    title: 'Cruises',
    count: 8,
    desc: 'Kerala backwaters, Brahmaputra & Ganga',
    color: '#1e40af',
    bg: '#eff6ff',
    border: '#bfdbfe',
  },
  {
    icon: '🧘',
    title: 'Wellness',
    count: 16,
    desc: 'Ayurveda, yoga retreats & naturopathy',
    color: '#6d28d9',
    bg: '#f5f3ff',
    border: '#ddd6fe',
  },
]

export default function Categories() {
  return (
    <section id="categories" style={{ padding: '80px 0', background: '#F5F0E8' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p style={{ fontSize: 12, color: '#ea580c', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 8 }}>
            Find Your Experience
          </p>
          <h2
            style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 700, color: '#1a1208' }}
          >
            Explore by Category
          </h2>
          <p style={{ color: '#6b7280', marginTop: 12, maxWidth: 480, margin: '12px auto 0' }}>
            India offers every kind of experience — pick what moves you
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {categories.map(cat => (
            <button
              key={cat.title}
              className="card-hover rounded-2xl p-5 text-center transition-all duration-300 border"
              style={{
                background: cat.bg,
                borderColor: cat.border,
                cursor: 'pointer',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = cat.color
                e.currentTarget.style.boxShadow = `0 8px 30px ${cat.color}22`
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = cat.border
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div style={{ fontSize: 32, marginBottom: 8 }}>{cat.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 14, color: '#1a1208', marginBottom: 4 }}>{cat.title}</div>
              <div style={{ fontSize: 11, color: cat.color, fontWeight: 600, marginBottom: 4 }}>
                {cat.count} places
              </div>
              <div style={{ fontSize: 11, color: '#6b7280', lineHeight: 1.4 }}>{cat.desc}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
