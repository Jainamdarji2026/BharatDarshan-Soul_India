const stats = [
  { value: '36', label: 'States & UTs', icon: '🗺️' },
  { value: '42', label: 'UNESCO Heritage Sites', icon: '🏛️' },
  { value: '106', label: 'National Parks', icon: '🌿' },
  { value: '7500+', label: 'km Coastline', icon: '🌊' },
  { value: '200+', label: 'Languages', icon: '🗣️' },
  { value: '5000+', label: 'Years of History', icon: '⏳' },
]

export default function Stats() {
  return (
    <section style={{ background: 'linear-gradient(135deg, #ea580c 0%, #c2410c 100%)', padding: '28px 0' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {stats.map(stat => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div
                className="font-bold leading-none mb-0.5"
                style={{ fontFamily: 'Playfair Display, serif', fontSize: 26, color: '#fff' }}
              >
                {stat.value}
              </div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.75)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
