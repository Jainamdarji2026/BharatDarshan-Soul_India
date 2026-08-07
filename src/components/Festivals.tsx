const festivals = [
  {
    name: 'Holi',
    subtitle: 'Festival of Colors',
    when: 'March',
    where: 'Mathura, Vrindavan & Nationwide',
    image: 'https://images.unsplash.com/photo-1576400883215-7083980b6674?w=600&h=400&fit=crop&auto=format',
    color: '#ea580c',
  },
  {
    name: 'Diwali',
    subtitle: 'Festival of Lights',
    when: 'October – November',
    where: 'Nationwide',
    image: 'https://images.unsplash.com/photo-1547393429-7cd0b46c09f7?w=600&h=400&fit=crop&auto=format',
    color: '#d97706',
  },
  {
    name: 'Kumbh Mela',
    subtitle: 'World\'s Largest Gathering',
    when: 'Every 3 years',
    where: 'Prayagraj, Haridwar, Ujjain, Nashik',
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=600&h=400&fit=crop&auto=format',
    color: '#7c3aed',
  },
  {
    name: 'Pushkar Fair',
    subtitle: 'Camel Festival',
    when: 'November',
    where: 'Pushkar, Rajasthan',
    image: 'https://images.unsplash.com/photo-1474418397713-7ede21d49118?w=600&h=400&fit=crop&auto=format',
    color: '#b45309',
  },
  {
    name: 'Rann Utsav',
    subtitle: 'White Desert Festival',
    when: 'Nov – Feb',
    where: 'Rann of Kutch, Gujarat',
    image: 'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=600&h=400&fit=crop&auto=format',
    color: '#0369a1',
  },
  {
    name: 'Hornbill Festival',
    subtitle: 'Festival of Festivals',
    when: 'December',
    where: 'Kohima, Nagaland',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop&auto=format',
    color: '#15803d',
  },
]

export default function Festivals() {
  return (
    <section id="festivals" style={{ padding: '80px 0', background: '#1a0a00' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p style={{ fontSize: 12, color: '#fb923c', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 8 }}>
            Celebrate India
          </p>
          <h2
            style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 700, color: '#fff' }}
          >
            Festivals of India
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.55)', marginTop: 12, maxWidth: 480, margin: '12px auto 0' }}>
            Every season in India is a celebration. Plan your visit around a festival for an unforgettable experience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {festivals.map(fest => (
            <div
              key={fest.name}
              className="relative rounded-2xl overflow-hidden card-hover"
              style={{ height: 300 }}
            >
              <img
                src={fest.image}
                alt={fest.name}
                className="w-full h-full object-cover"
                style={{ background: '#333' }}
              />
              <div
                className="absolute inset-0"
                style={{ background: `linear-gradient(to top, ${fest.color}ee 0%, ${fest.color}44 40%, transparent 70%)` }}
              />

              {/* Month badge */}
              <div className="absolute top-4 right-4">
                <span
                  className="px-3 py-1.5 rounded-full text-xs font-bold"
                  style={{ background: 'rgba(0,0,0,0.5)', color: '#fff', backdropFilter: 'blur(8px)' }}
                >
                  📅 {fest.when}
                </span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.75)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>
                  {fest.subtitle}
                </p>
                <h3
                  style={{ fontFamily: 'Playfair Display, serif', fontSize: 24, fontWeight: 700, color: '#fff', marginBottom: 4 }}
                >
                  {fest.name}
                </h3>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)' }}>
                  📍 {fest.where}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Festival pills */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {['Durga Puja', 'Ganesh Chaturthi', 'Onam', 'Pongal', 'Bihu', 'Goa Carnival', 'Hemis Festival', 'Thrissur Pooram', 'Rath Yatra', 'Navratri'].map(f => (
            <span
              key={f}
              className="px-4 py-2 rounded-full text-sm font-medium"
              style={{ background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.7)', border: '1px solid rgba(255,255,255,0.15)' }}
            >
              {f}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
