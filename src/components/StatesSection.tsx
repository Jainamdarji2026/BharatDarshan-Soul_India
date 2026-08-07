import { useState } from 'react'

const states = [
  { name: 'Rajasthan', tag: 'Land of Kings', image: 'https://images.unsplash.com/photo-1477587458883-47145ed31011?w=400&h=280&fit=crop&auto=format', top: 'Jaipur, Jodhpur, Udaipur', color: '#c2410c' },
  { name: 'Kerala', tag: "God's Own Country", image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400&h=280&fit=crop&auto=format', top: 'Munnar, Alleppey, Kovalam', color: '#15803d' },
  { name: 'Goa', tag: 'Sun, Sand & Spice', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&h=280&fit=crop&auto=format', top: 'Baga, Anjuna, Old Goa', color: '#1d4ed8' },
  { name: 'Himachal Pradesh', tag: 'Land of Gods', image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400&h=280&fit=crop&auto=format', top: 'Shimla, Manali, Dharamshala', color: '#7c3aed' },
  { name: 'Uttar Pradesh', tag: 'Heartland of India', image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400&h=280&fit=crop&auto=format', top: 'Agra, Varanasi, Lucknow', color: '#b45309' },
  { name: 'West Bengal', tag: 'Cultural Capital', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=280&fit=crop&auto=format', top: 'Kolkata, Darjeeling, Sundarbans', color: '#be185d' },
  { name: 'Assam', tag: 'Land of Rhinos', image: 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?w=400&h=280&fit=crop&auto=format', top: 'Kaziranga, Majuli, Guwahati', color: '#065f46' },
  { name: 'Tamil Nadu', tag: 'Temple State', image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&h=280&fit=crop&auto=format', top: 'Chennai, Madurai, Ooty', color: '#dc2626' },
  { name: 'Gujarat', tag: 'Land of Legends', image: 'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=400&h=280&fit=crop&auto=format', top: 'Gir, Rann of Kutch, Somnath', color: '#d97706' },
  { name: 'Maharashtra', tag: 'Spirit of India', image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&h=280&fit=crop&auto=format', top: 'Mumbai, Pune, Ajanta Caves', color: '#1e40af' },
  { name: 'Karnataka', tag: 'Land of Sandalwood', image: 'https://images.unsplash.com/photo-1580288348234-af7ef54ef6c9?w=400&h=280&fit=crop&auto=format', top: 'Bengaluru, Mysore, Coorg', color: '#92400e' },
  { name: 'Jammu & Kashmir', tag: 'Paradise on Earth', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=280&fit=crop&auto=format', top: 'Srinagar, Gulmarg, Pahalgam', color: '#0369a1' },
]

export default function StatesSection() {
  const [hoveredState, setHoveredState] = useState<string | null>(null)

  return (
    <section id="states" style={{ padding: '80px 0', background: '#FFFBF5' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p style={{ fontSize: 12, color: '#ea580c', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 8 }}>
              36 States & Union Territories
            </p>
            <h2
              style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 700, color: '#1a1208' }}
            >
              Explore by State
            </h2>
          </div>
          <a href="#" className="inline-flex items-center gap-2 font-semibold no-underline" style={{ color: '#ea580c', fontSize: 14 }}>
            All States & UTs
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-5">
          {states.map(state => (
            <div
              key={state.name}
              className="relative rounded-2xl overflow-hidden cursor-pointer"
              style={{
                height: 200,
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                transform: hoveredState === state.name ? 'translateY(-6px)' : 'none',
                boxShadow: hoveredState === state.name ? '0 20px 50px rgba(0,0,0,0.2)' : '0 4px 20px rgba(0,0,0,0.08)',
              }}
              onMouseEnter={() => setHoveredState(state.name)}
              onMouseLeave={() => setHoveredState(null)}
            >
              <img
                src={state.image}
                alt={state.name}
                className="w-full h-full object-cover"
                style={{ background: '#e5e7eb', transition: 'transform 0.5s ease', transform: hoveredState === state.name ? 'scale(1.08)' : 'scale(1)' }}
              />
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.1) 60%, transparent 100%)' }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div
                  className="inline-block px-2 py-0.5 rounded-full text-xs font-semibold mb-1"
                  style={{ background: state.color + '33', color: '#fff', border: `1px solid ${state.color}66` }}
                >
                  {state.tag}
                </div>
                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 18, fontWeight: 700, color: '#fff', lineHeight: 1.2 }}>
                  {state.name}
                </h3>
                {hoveredState === state.name && (
                  <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.8)', marginTop: 4 }}>
                    {state.top}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* All states pill list */}
        <div className="mt-10 flex flex-wrap gap-2">
          {['Andhra Pradesh','Arunachal Pradesh','Bihar','Chhattisgarh','Haryana','Jharkhand','Madhya Pradesh','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Sikkim','Telangana','Tripura','Uttarakhand','Andaman & Nicobar','Chandigarh','Delhi','Ladakh','Lakshadweep','Puducherry'].map(s => (
            <a
              key={s}
              href="#"
              className="no-underline px-4 py-1.5 rounded-full text-sm border transition-colors duration-200"
              style={{ color: '#374151', borderColor: '#e5e7eb', background: '#fff' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#ea580c'; e.currentTarget.style.color = '#ea580c' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.color = '#374151' }}
            >
              {s}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
