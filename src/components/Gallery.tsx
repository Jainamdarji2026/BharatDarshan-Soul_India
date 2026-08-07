const photos = [
  { id: 1, src: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&h=400&fit=crop&auto=format', alt: 'Taj Mahal', col: 'col-span-1 row-span-2', label: 'Taj Mahal' },
  { id: 2, src: 'https://images.unsplash.com/photo-1477587458883-47145ed31011?w=600&h=300&fit=crop&auto=format', alt: 'Rajasthan', col: 'col-span-1', label: 'Rajasthan' },
  { id: 3, src: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&h=300&fit=crop&auto=format', alt: 'Goa Beach', col: 'col-span-1', label: 'Goa' },
  { id: 4, src: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&h=300&fit=crop&auto=format', alt: 'Kerala', col: 'col-span-1 row-span-1', label: 'Kerala' },
  { id: 5, src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=300&fit=crop&auto=format', alt: 'Himalayas', col: 'col-span-2', label: 'Himalayas' },
  { id: 6, src: 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?w=600&h=300&fit=crop&auto=format', alt: 'Kaziranga', col: 'col-span-1', label: 'Kaziranga' },
  { id: 7, src: 'https://images.unsplash.com/photo-1547393429-7cd0b46c09f7?w=600&h=300&fit=crop&auto=format', alt: 'Diwali', col: 'col-span-1', label: 'Diwali' },
]

export default function Gallery() {
  return (
    <section id="gallery" style={{ padding: '80px 0', background: '#FFFBF5' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p style={{ fontSize: 12, color: '#ea580c', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 8 }}>
            Visual Journey
          </p>
          <h2
            style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 700, color: '#1a1208' }}
          >
            Photo Gallery
          </h2>
          <p style={{ color: '#6b7280', marginTop: 12 }}>
            India through the lens — a land of infinite beauty
          </p>
        </div>

        {/* Masonry-style grid */}
        <div
          className="grid gap-4"
          style={{ gridTemplateColumns: 'repeat(3, 1fr)', gridAutoRows: '200px' }}
        >
          {photos.map((photo, i) => (
            <div
              key={photo.id}
              className={`relative rounded-2xl overflow-hidden img-zoom cursor-pointer ${photo.col}`}
              style={{ gridRow: i === 0 ? 'span 2' : 'span 1' }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover"
                style={{ background: '#e5e7eb' }}
              />
              <div
                className="absolute inset-0 opacity-0 transition-opacity duration-300"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)' }}
                onMouseEnter={e => { e.currentTarget.style.opacity = '1' }}
                onMouseLeave={e => { e.currentTarget.style.opacity = '0' }}
              />
              <div
                className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 transition-all duration-300"
                style={{ pointerEvents: 'none' }}
              >
                <span style={{ color: '#fff', fontWeight: 600, fontSize: 15, fontFamily: 'Playfair Display, serif' }}>
                  {photo.label}
                </span>
              </div>
              {/* Hover overlay via parent */}
              <div
                className="absolute inset-0 flex items-end p-4"
                style={{ opacity: 0, transition: 'opacity 0.3s ease' }}
                onMouseEnter={e => { e.currentTarget.style.opacity = '1'; (e.currentTarget.previousElementSibling as HTMLElement).style.opacity = '1' }}
                onMouseLeave={e => { e.currentTarget.style.opacity = '0'; (e.currentTarget.previousElementSibling as HTMLElement).style.opacity = '0' }}
              >
                <span style={{ color: '#fff', fontWeight: 700, fontSize: 16, fontFamily: 'Playfair Display, serif', textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>
                  {photo.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <button
            className="px-8 py-3 rounded-xl text-sm font-semibold border-2 transition-all duration-200"
            style={{ borderColor: '#ea580c', color: '#ea580c' }}
            onMouseEnter={e => { e.currentTarget.style.background = '#ea580c'; e.currentTarget.style.color = '#fff' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#ea580c' }}
          >
            View Full Gallery
          </button>
        </div>
      </div>
    </section>
  )
}
