import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <section
      className="relative overflow-hidden"
      style={{ padding: '80px 0' }}
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1920&h=600&fit=crop&auto=format"
          alt="Travel background"
          className="w-full h-full object-cover"
          style={{ background: '#92400e' }}
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(30,58,138,0.92) 0%, rgba(194,65,12,0.88) 100%)' }} />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-semibold"
          style={{ background: 'rgba(255,255,255,0.15)', color: '#fdba74', border: '1px solid rgba(255,255,255,0.25)' }}
        >
          ✉️ Travel Newsletter
        </div>

        <h2
          style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 700, color: '#fff', lineHeight: 1.2, marginBottom: 16 }}
        >
          Never Miss an
          <span className="italic" style={{ color: '#fdba74' }}> Incredible</span> Experience
        </h2>

        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 16, marginBottom: 40, lineHeight: 1.6 }}>
          Get curated destination guides, festival calendars, travel tips, and exclusive deals delivered to your inbox.
        </p>

        {submitted ? (
          <div
            className="rounded-2xl py-6 px-8 text-center"
            style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)' }}
          >
            <p style={{ fontSize: 48, marginBottom: 8 }}>🇮🇳</p>
            <p style={{ color: '#fff', fontWeight: 700, fontSize: 20, fontFamily: 'Playfair Display, serif' }}>Incredible! You're subscribed.</p>
            <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: 4 }}>Watch your inbox for the best of India.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-3 max-w-lg mx-auto flex-wrap">
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="flex-1 px-5 py-3.5 rounded-xl text-sm outline-none min-w-0"
              style={{ background: 'rgba(255,255,255,0.95)', color: '#1a1208', border: 'none' }}
            />
            <button
              type="submit"
              className="px-6 py-3.5 rounded-xl text-sm font-bold text-white transition-transform duration-200 hover:scale-105 flex-shrink-0"
              style={{ background: '#FF9933', boxShadow: '0 4px 20px rgba(255,153,51,0.5)' }}
            >
              Subscribe Free
            </button>
          </form>
        )}

        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 16 }}>
          Join 2.4M+ travelers. Unsubscribe anytime.
        </p>
      </div>
    </section>
  )
}
