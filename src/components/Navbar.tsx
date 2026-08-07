import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'Home', href: '#' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'States & UTs', href: '#states' },
  { label: 'Categories', href: '#categories' },
  { label: 'Festivals', href: '#festivals' },
  { label: 'Heritage', href: '#heritage' },
  { label: 'Wildlife', href: '#' },
  { label: 'Gallery', href: '#gallery' },
]

interface NavbarProps {
  onMapClick?: () => void
}

export default function Navbar({ onMapClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(255, 251, 245, 0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        boxShadow: scrolled ? '0 2px 40px rgba(0,0,0,0.08)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between" style={{ height: 72 }}>
        <a href="#" className="flex items-center gap-3 no-underline">
          <div
            className="flex items-center justify-center rounded-xl font-bold text-white text-lg"
            style={{ width: 42, height: 42, background: 'linear-gradient(135deg, #FF9933 0%, #ea580c 100%)' }}
          >
            🇮🇳
          </div>
          <div>
            <div className="font-bold leading-none" style={{ fontFamily: 'Playfair Display, serif', fontSize: 18, color: scrolled ? '#1a1208' : '#fff' }}>
              Explore India
            </div>
            <div className="leading-none mt-0.5" style={{ fontSize: 10, color: scrolled ? '#ea580c' : '#fdba74', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Incredible Tourism Portal
            </div>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 no-underline"
              style={{ color: scrolled ? '#374151' : 'rgba(255,255,255,0.9)' }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(234,88,12,0.1)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={onMapClick}
            className="px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center gap-2"
            style={{ background: scrolled ? '#eff6ff' : 'rgba(255,255,255,0.15)', color: scrolled ? '#1d4ed8' : '#fff', border: `1.5px solid ${scrolled ? '#bfdbfe' : 'rgba(255,255,255,0.3)'}` }}
          >
            🗺️ Explore Map
          </button>
          <button
            className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200"
            style={{ background: 'linear-gradient(135deg, #ea580c 0%, #f97316 100%)', boxShadow: '0 4px 15px rgba(234,88,12,0.4)' }}
          >
            Plan Your Trip
          </button>
        </div>

        <button className="lg:hidden flex flex-col gap-1.5 p-2" onClick={() => setMenuOpen(!menuOpen)}>
          {[0, 1, 2].map(i => (
            <span key={i} className="block rounded-full" style={{ width: 22, height: 2, background: scrolled ? '#1a1208' : '#fff' }} />
          ))}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden px-6 pb-6 pt-2" style={{ background: 'rgba(255,251,245,0.98)' }}>
          {navLinks.map(link => (
            <a key={link.label} href={link.href} className="block py-3 text-sm font-medium border-b no-underline" style={{ color: '#374151', borderColor: '#f3e8d8' }} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
          <button onClick={() => { onMapClick?.(); setMenuOpen(false) }} className="mt-3 w-full py-3 rounded-xl text-sm font-semibold" style={{ background: '#eff6ff', color: '#1d4ed8' }}>
            🗺️ Explore Map
          </button>
          <button className="mt-2 w-full py-3 rounded-xl text-sm font-semibold text-white" style={{ background: 'linear-gradient(135deg, #ea580c 0%, #f97316 100%)' }}>
            Plan Your Trip
          </button>
        </div>
      )}
    </nav>
  )
}
