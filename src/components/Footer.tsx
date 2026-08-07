const footerLinks = {
  'Destinations': ['Top 50 Weekend Getaways', 'Hidden Gems', 'UNESCO Heritage', 'Top Beaches', 'Top Waterfalls', 'Forts & Palaces'],
  'Categories': ['Adventure Tourism', 'Spiritual Travel', 'Wildlife Safari', 'Hill Stations', 'Desert Tourism', 'Wellness Retreats'],
  'Travel Guide': ['Best Time to Visit', 'Visa Information', 'Travel Tips', 'Budget Planning', 'Local Cuisine', 'Safety Guide'],
  'About': ['About India', 'Contact Us', 'Press & Media', 'Partnerships', 'Privacy Policy', 'Terms of Use'],
}

export default function Footer() {
  return (
    <footer style={{ background: '#0f0700', color: '#fff' }}>
      {/* India flag accent */}
      <div style={{ height: 4, background: 'linear-gradient(to right, #FF9933 33%, #fff 33%, #fff 66%, #138808 66%)' }} />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div
                className="flex items-center justify-center rounded-xl font-bold text-white text-xl"
                style={{ width: 48, height: 48, background: 'linear-gradient(135deg, #FF9933 0%, #ea580c 100%)' }}
              >
                🇮🇳
              </div>
              <div>
                <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 20, fontWeight: 700, color: '#fff' }}>
                  Explore India
                </div>
                <div style={{ fontSize: 10, color: '#fb923c', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                  Incredible Tourism Portal
                </div>
              </div>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, lineHeight: 1.7, maxWidth: 280, marginBottom: 20 }}>
              Your complete guide to exploring the incredible diversity of India — from the Himalayas to the backwaters, deserts to rainforests.
            </p>
            <div className="flex gap-3">
              {['Facebook', 'Twitter', 'Instagram', 'YouTube'].map(social => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-200 no-underline text-xs font-bold"
                  style={{ background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.6)' }}
                  title={social}
                  onMouseEnter={e => { e.currentTarget.style.background = '#ea580c'; e.currentTarget.style.color = '#fff' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = 'rgba(255,255,255,0.6)' }}
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h3 style={{ fontSize: 12, fontWeight: 700, color: '#ea580c', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>
                {section}
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {links.map(link => (
                  <li key={link} style={{ marginBottom: 10 }}>
                    <a
                      href="#"
                      className="no-underline transition-colors duration-200"
                      style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}
                      onMouseEnter={e => { e.currentTarget.style.color = '#fff' }}
                      onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.5)' }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
        >
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>
            © 2025 Explore India – Incredible Tourism Portal. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.05em' }}>
              Atithi Devo Bhava — The Guest is God
            </span>
            <span style={{ fontSize: 20 }}>🙏</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
