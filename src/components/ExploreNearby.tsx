import { useState, useRef } from 'react'

// ─── Data ────────────────────────────────────────────────────────────────────

const CATEGORY_META: Record<string, { color: string; bg: string; icon: string; pin: string }> = {
  Beach:     { color: '#2563eb', bg: '#eff6ff', icon: '🏖️', pin: '#2563eb' },
  Nature:    { color: '#16a34a', bg: '#f0fdf4', icon: '🌿', pin: '#16a34a' },
  Historic:  { color: '#92400e', bg: '#fef3c7', icon: '🏛️', pin: '#92400e' },
  Museum:    { color: '#7c3aed', bg: '#f5f3ff', icon: '🎨', pin: '#7c3aed' },
  Entertainment: { color: '#ea580c', bg: '#fff7ed', icon: '🎡', pin: '#ea580c' },
  Religious: { color: '#dc2626', bg: '#fff1f2', icon: '🛕', pin: '#dc2626' },
  Adventure: { color: '#ca8a04', bg: '#fefce8', icon: '🧗', pin: '#ca8a04' },
  Wildlife:  { color: '#15803d', bg: '#f0fdf4', icon: '🐯', pin: '#15803d' },
  Hill:      { color: '#0369a1', bg: '#f0f9ff', icon: '⛰️', pin: '#0369a1' },
  Food:      { color: '#c2410c', bg: '#fff7ed', icon: '🍛', pin: '#c2410c' },
}

interface Attraction {
  id: number; name: string; category: string; x: number; y: number
  rating: number; reviews: number; distance: number; entryFee: string
  travelCar: string; travelBike: string; travelWalk: string
  hours: string; season: string; duration: string; crowd: 'Low' | 'Medium' | 'High'
  difficulty: 'Easy' | 'Moderate' | 'Hard'; wheelchair: boolean; parking: boolean
  washroom: boolean; food: boolean; hotels: boolean; guidedTours: boolean
  weather: string; description: string; image: string
  open: boolean; familyFriendly: boolean; popularity: number
}

const ATTRACTIONS: Attraction[] = [
  { id: 1, name: 'Gateway of India', category: 'Historic', x: 28, y: 62,
    rating: 4.8, reviews: 84320, distance: 1.2, entryFee: 'Free',
    travelCar: '5 min', travelBike: '7 min', travelWalk: '18 min',
    hours: '24 Hours', season: 'Nov – Feb', duration: '1–2 hrs',
    crowd: 'High', difficulty: 'Easy', wheelchair: true, parking: true,
    washroom: true, food: true, hotels: true, guidedTours: true,
    weather: '☀️ 32°C', description: 'Iconic arch monument built in 1924 overlooking the Arabian Sea in Mumbai.',
    image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&h=250&fit=crop&auto=format',
    open: true, familyFriendly: true, popularity: 98 },

  { id: 2, name: 'Juhu Beach', category: 'Beach', x: 20, y: 48,
    rating: 4.2, reviews: 32100, distance: 4.5, entryFee: 'Free',
    travelCar: '20 min', travelBike: '25 min', travelWalk: '55 min',
    hours: '6 AM – 10 PM', season: 'Oct – Mar', duration: '2–3 hrs',
    crowd: 'High', difficulty: 'Easy', wheelchair: true, parking: false,
    washroom: true, food: true, hotels: true, guidedTours: false,
    weather: '🌊 30°C', description: 'Famous beach known for street food, evening walks and Bollywood celebrity sightings.',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&h=250&fit=crop&auto=format',
    open: true, familyFriendly: true, popularity: 82 },

  { id: 3, name: 'Sanjay Gandhi National Park', category: 'Nature', x: 35, y: 30,
    rating: 4.6, reviews: 18900, distance: 8.3, entryFee: '₹53',
    travelCar: '35 min', travelBike: '40 min', travelWalk: '—',
    hours: '7:30 AM – 6 PM', season: 'Oct – May', duration: '3–5 hrs',
    crowd: 'Medium', difficulty: 'Easy', wheelchair: false, parking: true,
    washroom: true, food: true, hotels: false, guidedTours: true,
    weather: '🌿 28°C', description: 'A vast national park inside Mumbai city with leopards, caves, and a scenic lake.',
    image: 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?w=400&h=250&fit=crop&auto=format',
    open: true, familyFriendly: true, popularity: 75 },

  { id: 4, name: 'Chhatrapati Shivaji Terminus', category: 'Historic', x: 34, y: 58,
    rating: 4.7, reviews: 55200, distance: 2.8, entryFee: 'Free',
    travelCar: '12 min', travelBike: '15 min', travelWalk: '38 min',
    hours: '24 Hours', season: 'Year Round', duration: '1 hr',
    crowd: 'High', difficulty: 'Easy', wheelchair: true, parking: false,
    washroom: true, food: true, hotels: true, guidedTours: true,
    weather: '☀️ 32°C', description: 'UNESCO World Heritage railway station — a stunning Victorian Gothic masterpiece.',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400&h=250&fit=crop&auto=format',
    open: true, familyFriendly: true, popularity: 91 },

  { id: 5, name: 'Elephanta Caves', category: 'Historic', x: 48, y: 72,
    rating: 4.5, reviews: 29800, distance: 12.0, entryFee: '₹600',
    travelCar: '— (Boat)', travelBike: '— (Boat)', travelWalk: '— (Boat)',
    hours: '9 AM – 5:30 PM', season: 'Nov – Mar', duration: '2–3 hrs',
    crowd: 'Medium', difficulty: 'Moderate', wheelchair: false, parking: false,
    washroom: true, food: true, hotels: false, guidedTours: true,
    weather: '⛅ 30°C', description: 'UNESCO island caves with magnificent rock-cut temples dedicated to Lord Shiva.',
    image: 'https://images.unsplash.com/photo-1580288348234-af7ef54ef6c9?w=400&h=250&fit=crop&auto=format',
    open: true, familyFriendly: true, popularity: 78 },

  { id: 6, name: 'Siddhivinayak Temple', category: 'Religious', x: 25, y: 68,
    rating: 4.9, reviews: 110400, distance: 3.5, entryFee: 'Free',
    travelCar: '15 min', travelBike: '18 min', travelWalk: '45 min',
    hours: '5:30 AM – 10 PM', season: 'Year Round', duration: '1–2 hrs',
    crowd: 'High', difficulty: 'Easy', wheelchair: true, parking: true,
    washroom: true, food: true, hotels: true, guidedTours: false,
    weather: '☀️ 32°C', description: 'One of Mumbai\'s most visited temples dedicated to Lord Ganesha, drawing millions annually.',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&h=250&fit=crop&auto=format',
    open: true, familyFriendly: true, popularity: 96 },

  { id: 7, name: 'Essel World', category: 'Entertainment', x: 14, y: 38,
    rating: 4.1, reviews: 22600, distance: 16.0, entryFee: '₹1,099',
    travelCar: '50 min', travelBike: '55 min', travelWalk: '—',
    hours: '11 AM – 7 PM', season: 'Year Round', duration: '4–6 hrs',
    crowd: 'Medium', difficulty: 'Easy', wheelchair: true, parking: true,
    washroom: true, food: true, hotels: true, guidedTours: false,
    weather: '☀️ 33°C', description: 'India\'s first amusement park with over 45 rides including rollercoasters and a water park.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop&auto=format',
    open: false, familyFriendly: true, popularity: 65 },

  { id: 8, name: 'Trekking at Karnala Fort', category: 'Adventure', x: 55, y: 52,
    rating: 4.4, reviews: 8700, distance: 22.0, entryFee: '₹40',
    travelCar: '55 min', travelBike: '60 min', travelWalk: '—',
    hours: '6 AM – 6 PM', season: 'Oct – Feb', duration: '4–5 hrs',
    crowd: 'Low', difficulty: 'Moderate', wheelchair: false, parking: true,
    washroom: false, food: false, hotels: false, guidedTours: true,
    weather: '🌤️ 27°C', description: 'A bird sanctuary with a historic fort — popular trekking destination near Mumbai.',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400&h=250&fit=crop&auto=format',
    open: true, familyFriendly: false, popularity: 55 },

  { id: 9, name: 'Chowpatty Beach', category: 'Beach', x: 23, y: 55,
    rating: 4.0, reviews: 28000, distance: 2.0, entryFee: 'Free',
    travelCar: '8 min', travelBike: '10 min', travelWalk: '25 min',
    hours: '24 Hours', season: 'Oct – Mar', duration: '1–2 hrs',
    crowd: 'High', difficulty: 'Easy', wheelchair: true, parking: false,
    washroom: true, food: true, hotels: true, guidedTours: false,
    weather: '🌊 31°C', description: 'Famous for pav bhaji and bhel puri, the go-to spot for Mumbai street food by the sea.',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400&h=250&fit=crop&auto=format',
    open: true, familyFriendly: true, popularity: 80 },

  { id: 10, name: 'CSMVS Museum', category: 'Museum', x: 30, y: 65,
    rating: 4.6, reviews: 14300, distance: 2.5, entryFee: '₹185',
    travelCar: '10 min', travelBike: '12 min', travelWalk: '30 min',
    hours: '10:15 AM – 6 PM', season: 'Year Round', duration: '2–3 hrs',
    crowd: 'Low', difficulty: 'Easy', wheelchair: true, parking: false,
    washroom: true, food: false, hotels: true, guidedTours: true,
    weather: '☀️ 32°C', description: 'India\'s premier museum housing artifacts from across the subcontinent spanning 5,000 years.',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed31011?w=400&h=250&fit=crop&auto=format',
    open: true, familyFriendly: true, popularity: 70 },

  { id: 11, name: 'Powai Lake', category: 'Nature', x: 50, y: 38,
    rating: 4.3, reviews: 9200, distance: 18.0, entryFee: 'Free',
    travelCar: '45 min', travelBike: '50 min', travelWalk: '—',
    hours: '6 AM – 8 PM', season: 'Year Round', duration: '1–2 hrs',
    crowd: 'Low', difficulty: 'Easy', wheelchair: true, parking: true,
    washroom: false, food: true, hotels: true, guidedTours: false,
    weather: '🌤️ 28°C', description: 'Scenic artificial lake surrounded by hills, home to crocodiles and rich birdlife.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop&auto=format',
    open: true, familyFriendly: true, popularity: 60 },

  { id: 12, name: 'Haji Ali Dargah', category: 'Religious', x: 22, y: 64,
    rating: 4.7, reviews: 47000, distance: 2.8, entryFee: 'Free',
    travelCar: '12 min', travelBike: '15 min', travelWalk: '35 min',
    hours: '5:30 AM – 10 PM', season: 'Year Round', duration: '1 hr',
    crowd: 'High', difficulty: 'Easy', wheelchair: false, parking: false,
    washroom: true, food: true, hotels: true, guidedTours: false,
    weather: '☀️ 31°C', description: 'A 15th-century mosque and dargah set on a tiny islet in the Arabian Sea, accessible via causeway.',
    image: 'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=400&h=250&fit=crop&auto=format',
    open: true, familyFriendly: true, popularity: 88 },
]

const FILTER_CHIPS = ['All', 'Beach', 'Historic', 'Religious', 'Nature', 'Museum', 'Entertainment', 'Adventure', 'Wildlife', 'Hill', 'Food']
const DISTANCE_OPTIONS = [5, 10, 25, 50, 100]
const MAP_LAYERS = ['Street', 'Satellite', 'Terrain']

// ─── Map background SVG ───────────────────────────────────────────────────────

function MapBackground() {
  return (
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1"/>
        </pattern>
        <filter id="blur-sm">
          <feGaussianBlur stdDeviation="1"/>
        </filter>
      </defs>
      {/* Base water */}
      <rect width="100%" height="100%" fill="#c8e6f7"/>
      {/* Land masses */}
      <ellipse cx="40%" cy="45%" rx="38%" ry="40%" fill="#d4e8c2" opacity="0.8"/>
      <ellipse cx="55%" cy="35%" rx="22%" ry="18%" fill="#ddefc8" opacity="0.6"/>
      <ellipse cx="25%" cy="60%" rx="18%" ry="15%" fill="#d4e8c2" opacity="0.5"/>
      {/* Roads */}
      <path d="M 15% 80% Q 35% 60% 55% 55% T 85% 35%" stroke="#fff" strokeWidth="4" fill="none" opacity="0.7"/>
      <path d="M 10% 40% Q 30% 50% 50% 45% T 90% 50%" stroke="#fff" strokeWidth="3" fill="none" opacity="0.6"/>
      <path d="M 30% 20% Q 40% 40% 35% 65% T 30% 85%" stroke="#fff" strokeWidth="3" fill="none" opacity="0.5"/>
      <path d="M 50% 25% Q 60% 42% 65% 60% T 60% 80%" stroke="#f5f5dc" strokeWidth="2" fill="none" opacity="0.5"/>
      <path d="M 20% 30% Q 35% 38% 40% 50%" stroke="#fff" strokeWidth="2" fill="none" opacity="0.4"/>
      {/* Water body */}
      <ellipse cx="72%" cy="72%" rx="20%" ry="15%" fill="#a8d8ea" opacity="0.6"/>
      <ellipse cx="12%" cy="25%" rx="10%" ry="8%" fill="#a8d8ea" opacity="0.4"/>
      {/* Urban blocks */}
      {[[28,58],[34,54],[22,50],[40,44],[30,40],[48,36]].map(([cx,cy],i) => (
        <rect key={i} x={`${cx}%`} y={`${cy}%`} width="4%" height="3%" rx="2" fill="#c8c8c8" opacity="0.25"/>
      ))}
      {/* Grid overlay */}
      <rect width="100%" height="100%" fill="url(#grid)"/>
      {/* Vignette */}
      <radialGradient id="vig" cx="50%" cy="50%">
        <stop offset="60%" stopColor="transparent"/>
        <stop offset="100%" stopColor="rgba(30,40,60,0.25)"/>
      </radialGradient>
      <rect width="100%" height="100%" fill="url(#vig)"/>
    </svg>
  )
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function CrowdDot({ level }: { level: 'Low' | 'Medium' | 'High' }) {
  const map = { Low: '#16a34a', Medium: '#d97706', High: '#dc2626' }
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="inline-block rounded-full" style={{ width: 8, height: 8, background: map[level] }} />
      <span style={{ fontSize: 12, color: map[level], fontWeight: 600 }}>{level} Crowd</span>
    </span>
  )
}

function PopularityBar({ value }: { value: number }) {
  return (
    <div style={{ height: 6, background: '#f3f4f6', borderRadius: 3, overflow: 'hidden', width: '100%' }}>
      <div style={{ height: '100%', width: `${value}%`, background: 'linear-gradient(to right, #f97316, #ea580c)', borderRadius: 3, transition: 'width 0.5s ease' }} />
    </div>
  )
}

function InfoCard({ attraction, onClose }: { attraction: Attraction; onClose: () => void }) {
  const meta = CATEGORY_META[attraction.category] || CATEGORY_META.Historic
  const amenities = [
    { icon: attraction.wheelchair ? '♿' : '🚫', label: 'Wheelchair', ok: attraction.wheelchair },
    { icon: attraction.parking ? '🅿️' : '🚫', label: 'Parking', ok: attraction.parking },
    { icon: attraction.washroom ? '🚻' : '🚫', label: 'Washroom', ok: attraction.washroom },
    { icon: attraction.food ? '🍽️' : '🚫', label: 'Food', ok: attraction.food },
    { icon: attraction.hotels ? '🏨' : '🚫', label: 'Hotels', ok: attraction.hotels },
    { icon: attraction.guidedTours ? '🎧' : '🚫', label: 'Guide', ok: attraction.guidedTours },
  ]
  return (
    <div
      className="absolute z-30 rounded-2xl overflow-hidden"
      style={{
        width: 340, top: `${Math.min(attraction.y, 65)}%`, left: `${Math.min(attraction.x + 3, 58)}%`,
        background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(20px)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.25)', border: '1px solid rgba(255,255,255,0.6)',
        animation: 'fadeInUp 0.2s ease',
      }}
    >
      <style>{`@keyframes fadeInUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`}</style>
      <div className="relative" style={{ height: 160 }}>
        <img src={attraction.image} alt={attraction.name} className="w-full h-full object-cover" style={{ background: '#e5e7eb' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%)' }} />
        <button onClick={onClose} className="absolute top-3 right-3 flex items-center justify-center rounded-full text-white" style={{ width: 28, height: 28, background: 'rgba(0,0,0,0.5)', fontSize: 14 }}>✕</button>
        <div className="absolute bottom-3 left-3 flex gap-2 items-center">
          <span className="px-2.5 py-1 rounded-full text-xs font-bold" style={{ background: meta.bg, color: meta.color }}>
            {meta.icon} {attraction.category}
          </span>
          <span className="px-2 py-1 rounded-full text-xs font-bold" style={{ background: attraction.open ? '#f0fdf4' : '#fff1f2', color: attraction.open ? '#16a34a' : '#dc2626' }}>
            {attraction.open ? '● Open' : '● Closed'}
          </span>
        </div>
      </div>

      <div style={{ padding: '14px 16px 0' }}>
        <div className="flex items-start justify-between">
          <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 16, fontWeight: 700, color: '#1a1208', lineHeight: 1.3 }}>{attraction.name}</h3>
          <div style={{ fontSize: 11, color: '#6b7280', textAlign: 'right', flexShrink: 0, marginLeft: 8 }}>{attraction.weather}</div>
        </div>
        <div className="flex items-center gap-3 mt-1.5 mb-2">
          <span style={{ color: '#f59e0b', fontSize: 13 }}>{'★'.repeat(Math.round(attraction.rating))}</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#1a1208' }}>{attraction.rating}</span>
          <span style={{ fontSize: 11, color: '#9ca3af' }}>({attraction.reviews.toLocaleString()} reviews)</span>
        </div>
        <PopularityBar value={attraction.popularity} />
        <p style={{ fontSize: 12, color: '#6b7280', lineHeight: 1.5, margin: '8px 0' }}>{attraction.description}</p>

        {/* Info grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 mb-3" style={{ fontSize: 12 }}>
          {[
            ['📍 Distance', `${attraction.distance} km`],
            ['💰 Entry Fee', attraction.entryFee],
            ['🚗 By Car', attraction.travelCar],
            ['🛵 By Bike', attraction.travelBike],
            ['🚶 Walking', attraction.travelWalk],
            ['🕐 Hours', attraction.hours],
            ['🗓 Best Season', attraction.season],
            ['⏱ Duration', attraction.duration],
            ['💪 Difficulty', attraction.difficulty],
          ].map(([label, val]) => (
            <div key={label} className="flex justify-between" style={{ borderBottom: '1px solid #f3f4f6', paddingBottom: 3 }}>
              <span style={{ color: '#9ca3af' }}>{label}</span>
              <span style={{ color: '#374151', fontWeight: 600 }}>{val}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3 mb-3">
          <CrowdDot level={attraction.crowd} />
        </div>

        {/* Amenities */}
        <div className="flex flex-wrap gap-2 mb-3">
          {amenities.map(a => (
            <span key={a.label} className="text-xs px-2 py-1 rounded-lg" style={{ background: a.ok ? '#f0fdf4' : '#f9fafb', color: a.ok ? '#166534' : '#9ca3af' }}>
              {a.icon} {a.label}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2 pb-4">
          <button className="flex-1 py-2 rounded-xl text-xs font-bold text-white" style={{ background: 'linear-gradient(135deg, #ea580c, #f97316)' }}>View Details</button>
          <button className="flex-1 py-2 rounded-xl text-xs font-bold" style={{ background: '#eff6ff', color: '#1d4ed8' }}>Get Directions</button>
          <button className="py-2 px-3 rounded-xl text-xs" style={{ background: '#f9fafb', color: '#374151' }}>🔖</button>
          <button className="py-2 px-3 rounded-xl text-xs" style={{ background: '#f9fafb', color: '#374151' }}>↗</button>
        </div>
      </div>
    </div>
  )
}

function SidebarCard({
  attraction, selected, onSelect, onHover,
}: {
  attraction: Attraction; selected: boolean; onSelect: () => void; onHover: () => void
}) {
  const meta = CATEGORY_META[attraction.category] || CATEGORY_META.Historic
  return (
    <div
      onClick={onSelect}
      onMouseEnter={onHover}
      className="flex gap-3 rounded-xl p-3 cursor-pointer transition-all duration-200"
      style={{
        background: selected ? '#fff7ed' : '#fff',
        border: `1.5px solid ${selected ? '#ea580c' : '#f3f4f6'}`,
        boxShadow: selected ? '0 4px 16px rgba(234,88,12,0.15)' : '0 2px 8px rgba(0,0,0,0.04)',
      }}
    >
      <div className="relative flex-shrink-0 rounded-xl overflow-hidden" style={{ width: 80, height: 72 }}>
        <img src={attraction.image} alt={attraction.name} className="w-full h-full object-cover" style={{ background: '#e5e7eb' }} />
        {selected && (
          <div className="absolute inset-0 flex items-center justify-center" style={{ background: 'rgba(234,88,12,0.3)' }}>
            <span style={{ color: '#fff', fontSize: 18 }}>✓</span>
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-1">
          <h4 style={{ fontSize: 13, fontWeight: 700, color: '#1a1208', lineHeight: 1.3 }}>{attraction.name}</h4>
          <span style={{ fontSize: 11, color: '#f59e0b', flexShrink: 0 }}>★ {attraction.rating}</span>
        </div>
        <div className="flex items-center gap-2 mt-0.5 flex-wrap">
          <span className="px-2 py-0.5 rounded-md text-xs font-semibold" style={{ background: meta.bg, color: meta.color }}>
            {meta.icon} {attraction.category}
          </span>
          <span style={{ fontSize: 11, color: '#6b7280' }}>📍 {attraction.distance} km</span>
          <span style={{ fontSize: 11, color: '#6b7280' }}>🚗 {attraction.travelCar}</span>
        </div>
        <div className="flex items-center justify-between mt-1.5">
          <span style={{ fontSize: 11, color: attraction.entryFee === 'Free' ? '#16a34a' : '#374151', fontWeight: 600 }}>
            {attraction.entryFee === 'Free' ? '✓ Free Entry' : `Entry: ${attraction.entryFee}`}
          </span>
          <span className="text-xs px-1.5 py-0.5 rounded-md" style={{ background: attraction.open ? '#f0fdf4' : '#fff1f2', color: attraction.open ? '#16a34a' : '#dc2626', fontWeight: 600 }}>
            {attraction.open ? 'Open' : 'Closed'}
          </span>
        </div>
      </div>
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function ExploreNearby({ onBack }: { onBack: () => void }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [distance, setDistance] = useState(50)
  const [openNow, setOpenNow] = useState(false)
  const [familyOnly, setFamilyOnly] = useState(false)
  const [minRating, setMinRating] = useState(0)
  const [selectedIds, setSelectedIds] = useState<number[]>([])
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const [mapLayer, setMapLayer] = useState('Street')
  const [fullscreen, setFullscreen] = useState(false)
  const [showRoutePanel, setShowRoutePanel] = useState(false)
  const mapRef = useRef<HTMLDivElement>(null)

  const filtered = ATTRACTIONS.filter(a => {
    if (activeCategory !== 'All' && a.category !== activeCategory) return false
    if (a.distance > distance) return false
    if (openNow && !a.open) return false
    if (familyOnly && !a.familyFriendly) return false
    if (a.rating < minRating) return false
    return true
  })

  const selectedAttractions = ATTRACTIONS.filter(a => selectedIds.includes(a.id))
  const totalDistance = selectedAttractions.reduce((s, a) => s + a.distance, 0)
  const avgRating = filtered.length ? (filtered.reduce((s, a) => s + a.rating, 0) / filtered.length).toFixed(1) : '–'
  const totalFees = selectedAttractions.filter(a => a.entryFee !== 'Free').reduce((s, a) => s + parseInt(a.entryFee.replace(/[₹,]/g, '')) || 0, 0)

  const toggleSelect = (id: number) =>
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])

  const hoveredAttraction = hoveredId ? ATTRACTIONS.find(a => a.id === hoveredId) : null

  const mapLayerStyle: Record<string, { filter: string }> = {
    Street:    { filter: 'none' },
    Satellite: { filter: 'saturate(0.7) brightness(0.85)' },
    Terrain:   { filter: 'hue-rotate(20deg) saturate(1.2)' },
  }

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', background: '#0f172a', overflow: 'hidden' }}>

      {/* ── Top bar ── */}
      <div
        className="flex-shrink-0 flex items-center gap-3 px-5"
        style={{ height: 60, background: 'rgba(15,23,42,0.98)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}
      >
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm font-medium transition-colors"
          style={{ background: 'rgba(255,255,255,0.06)', color: '#cbd5e1' }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)' }}
        >
          ← Back
        </button>

        <div style={{ width: 1, height: 28, background: 'rgba(255,255,255,0.1)' }} />

        <div style={{ fontSize: 16, fontFamily: 'Playfair Display, serif', color: '#f1f5f9', fontWeight: 700 }}>
          🗺️ Explore Nearby
        </div>

        {/* Search */}
        <div
          className="flex-1 max-w-lg flex items-center gap-3 px-4 rounded-xl ml-3"
          style={{ height: 38, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}
        >
          <svg width="16" height="16" fill="none" stroke="#94a3b8" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="text"
            placeholder="Search destination or landmark..."
            className="flex-1 bg-transparent outline-none text-sm"
            style={{ color: '#f1f5f9' }}
          />
          <button
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold"
            style={{ background: 'rgba(37,99,235,0.25)', color: '#93c5fd' }}
          >
            📍 Near Me
          </button>
        </div>

        <div className="ml-auto flex items-center gap-2">
          {selectedIds.length > 0 && (
            <button
              onClick={() => setShowRoutePanel(!showRoutePanel)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold"
              style={{ background: '#ea580c', color: '#fff', boxShadow: '0 4px 12px rgba(234,88,12,0.4)' }}
            >
              🗺 Route Plan ({selectedIds.length})
            </button>
          )}
          <span style={{ fontSize: 12, color: '#64748b' }}>Mumbai, MH</span>
        </div>
      </div>

      {/* ── Main area ── */}
      <div className="flex flex-1 min-h-0">

        {/* ─ Left sidebar ─ */}
        {!fullscreen && (
          <div
            className="flex-shrink-0 flex flex-col"
            style={{ width: 380, background: '#fff', borderRight: '1px solid #f1f5f9', overflow: 'hidden' }}
          >
            {/* Filters */}
            <div style={{ padding: '14px 16px 0', borderBottom: '1px solid #f3f4f6', flexShrink: 0 }}>
              {/* Category chips */}
              <div className="flex gap-1.5 overflow-x-auto hide-scrollbar pb-3">
                {FILTER_CHIPS.map(cat => {
                  const meta = cat === 'All' ? null : CATEGORY_META[cat]
                  return (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-150"
                      style={{
                        background: activeCategory === cat ? '#ea580c' : '#f8fafc',
                        color: activeCategory === cat ? '#fff' : '#374151',
                        border: `1.5px solid ${activeCategory === cat ? '#ea580c' : '#e2e8f0'}`,
                      }}
                    >
                      {meta?.icon} {cat}
                    </button>
                  )
                })}
              </div>

              {/* Distance slider */}
              <div className="mb-3">
                <div className="flex justify-between mb-1.5" style={{ fontSize: 12 }}>
                  <span style={{ color: '#6b7280', fontWeight: 600 }}>Distance</span>
                  <span style={{ color: '#ea580c', fontWeight: 700 }}>{distance} km</span>
                </div>
                <input
                  type="range" min="5" max="100" step="5" value={distance}
                  onChange={e => setDistance(Number(e.target.value))}
                  className="w-full" style={{ accentColor: '#ea580c' }}
                />
                <div className="flex justify-between" style={{ fontSize: 10, color: '#9ca3af' }}>
                  {DISTANCE_OPTIONS.map(d => <span key={d}>{d}km</span>)}
                </div>
              </div>

              {/* Toggles */}
              <div className="grid grid-cols-2 gap-2 mb-3">
                {[
                  { label: '🟢 Open Now', value: openNow, set: setOpenNow },
                  { label: '👨‍👩‍👧 Family Friendly', value: familyOnly, set: setFamilyOnly },
                ].map(({ label, value, set }) => (
                  <button
                    key={label}
                    onClick={() => set(!value)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all"
                    style={{ background: value ? '#fff7ed' : '#f8fafc', color: value ? '#ea580c' : '#6b7280', border: `1.5px solid ${value ? '#ea580c' : '#e2e8f0'}` }}
                  >
                    <span
                      className="rounded-full transition-all"
                      style={{ width: 14, height: 14, background: value ? '#ea580c' : '#d1d5db', display: 'inline-block', flexShrink: 0 }}
                    />
                    {label}
                  </button>
                ))}
              </div>

              {/* Rating filter */}
              <div className="flex items-center gap-2 mb-3">
                <span style={{ fontSize: 12, color: '#6b7280', fontWeight: 600 }}>Min rating:</span>
                {[0, 3, 3.5, 4, 4.5].map(r => (
                  <button
                    key={r}
                    onClick={() => setMinRating(r)}
                    className="px-2.5 py-1 rounded-lg text-xs font-semibold transition-all"
                    style={{ background: minRating === r ? '#fef9c3' : '#f8fafc', color: minRating === r ? '#a16207' : '#6b7280', border: `1.5px solid ${minRating === r ? '#fbbf24' : '#e2e8f0'}` }}
                  >
                    {r === 0 ? 'Any' : `★ ${r}+`}
                  </button>
                ))}
              </div>
            </div>

            {/* Results header */}
            <div className="flex items-center justify-between px-4 py-2.5 flex-shrink-0" style={{ borderBottom: '1px solid #f3f4f6' }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#1a1208' }}>{filtered.length} places found</span>
              <span style={{ fontSize: 11, color: '#9ca3af' }}>Sorted by distance</span>
            </div>

            {/* Attraction list */}
            <div className="flex-1 overflow-y-auto hide-scrollbar" style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {filtered.map(a => (
                <SidebarCard
                  key={a.id}
                  attraction={a}
                  selected={selectedIds.includes(a.id)}
                  onSelect={() => toggleSelect(a.id)}
                  onHover={() => setHoveredId(a.id)}
                />
              ))}
              {filtered.length === 0 && (
                <div className="text-center py-12" style={{ color: '#9ca3af' }}>
                  <p style={{ fontSize: 32 }}>🔍</p>
                  <p style={{ fontSize: 14, fontWeight: 600, marginTop: 8 }}>No places found</p>
                  <p style={{ fontSize: 12, marginTop: 4 }}>Try adjusting your filters</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ─ Map area ─ */}
        <div ref={mapRef} className="relative flex-1 overflow-hidden" style={{ ...mapLayerStyle[mapLayer] }}>
          <MapBackground />

          {/* Map overlay tone */}
          <div className="absolute inset-0" style={{ background: mapLayer === 'Satellite' ? 'rgba(0,20,40,0.3)' : 'rgba(200,230,247,0.1)', pointerEvents: 'none' }} />

          {/* Pins */}
          {filtered.map(a => {
            const meta = CATEGORY_META[a.category] || CATEGORY_META.Historic
            const isHovered = hoveredId === a.id
            const isSelected = selectedIds.includes(a.id)
            return (
              <div
                key={a.id}
                className="absolute"
                style={{
                  left: `${a.x}%`, top: `${a.y}%`,
                  transform: `translate(-50%, -100%) ${isHovered ? 'translateY(-6px) scale(1.15)' : 'none'}`,
                  transition: 'transform 0.2s ease',
                  zIndex: isHovered || isSelected ? 20 : 10,
                  cursor: 'pointer',
                }}
                onMouseEnter={() => setHoveredId(a.id)}
                onMouseLeave={() => { if (!isSelected) setHoveredId(null) }}
                onClick={() => { setHoveredId(a.id); toggleSelect(a.id) }}
              >
                {/* Pin body */}
                <div style={{ position: 'relative' }}>
                  <div
                    className="flex items-center justify-center rounded-full"
                    style={{
                      width: isHovered || isSelected ? 44 : 36,
                      height: isHovered || isSelected ? 44 : 36,
                      background: isSelected ? '#ea580c' : meta.pin,
                      boxShadow: `0 4px 16px ${meta.pin}55`,
                      border: `3px solid #fff`,
                      transition: 'all 0.2s ease',
                      fontSize: isHovered || isSelected ? 20 : 16,
                    }}
                  >
                    {meta.icon}
                  </div>
                  {/* Pin tail */}
                  <div style={{
                    position: 'absolute', bottom: -8, left: '50%', transform: 'translateX(-50%)',
                    width: 0, height: 0,
                    borderLeft: '6px solid transparent', borderRight: '6px solid transparent',
                    borderTop: `10px solid ${isSelected ? '#ea580c' : meta.pin}`,
                  }} />
                  {/* Pulse on hover */}
                  {isHovered && (
                    <div
                      className="absolute rounded-full"
                      style={{
                        inset: -8, background: `${meta.pin}22`,
                        animation: 'ping 1s cubic-bezier(0,0,0.2,1) infinite',
                      }}
                    />
                  )}
                  <style>{`@keyframes ping{75%,100%{transform:scale(1.5);opacity:0}}`}</style>
                </div>
                {/* Name label */}
                {isHovered && (
                  <div
                    className="absolute text-xs font-bold rounded-lg px-2 py-1 whitespace-nowrap"
                    style={{
                      bottom: '110%', left: '50%', transform: 'translateX(-50%)',
                      background: 'rgba(0,0,0,0.8)', color: '#fff',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                    }}
                  >
                    {a.name}
                  </div>
                )}
              </div>
            )
          })}

          {/* Info card popup */}
          {hoveredId && hoveredAttraction && (
            <InfoCard attraction={hoveredAttraction} onClose={() => setHoveredId(null)} />
          )}

          {/* Map controls */}
          <div
            className="absolute top-4 right-4 flex flex-col gap-2"
            style={{ zIndex: 25 }}
          >
            {/* Layer toggle */}
            <div className="rounded-xl overflow-hidden flex flex-col" style={{ background: 'rgba(255,255,255,0.95)', boxShadow: '0 4px 20px rgba(0,0,0,0.12)' }}>
              {MAP_LAYERS.map((l, i) => (
                <button
                  key={l}
                  onClick={() => setMapLayer(l)}
                  className="px-3 py-2 text-xs font-semibold transition-colors"
                  style={{
                    background: mapLayer === l ? '#1d4ed8' : 'transparent',
                    color: mapLayer === l ? '#fff' : '#374151',
                    borderBottom: i < MAP_LAYERS.length - 1 ? '1px solid #f3f4f6' : 'none',
                  }}
                >
                  {l}
                </button>
              ))}
            </div>

            {/* Zoom */}
            <div className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.95)', boxShadow: '0 4px 20px rgba(0,0,0,0.12)' }}>
              {['+', '−'].map(z => (
                <button key={z} className="block w-full py-2.5 text-lg font-bold transition-colors" style={{ color: '#374151' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#f3f4f6' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
                >{z}</button>
              ))}
            </div>

            {/* Fullscreen */}
            <button
              onClick={() => setFullscreen(!fullscreen)}
              className="flex items-center justify-center rounded-xl text-sm"
              style={{ width: 36, height: 36, background: 'rgba(255,255,255,0.95)', boxShadow: '0 4px 20px rgba(0,0,0,0.12)', color: '#374151' }}
            >
              {fullscreen ? '⊡' : '⛶'}
            </button>

            {/* Compass */}
            <div
              className="flex items-center justify-center rounded-full text-lg font-bold"
              style={{ width: 36, height: 36, background: 'rgba(255,255,255,0.95)', boxShadow: '0 4px 20px rgba(0,0,0,0.12)', color: '#dc2626' }}
            >
              N
            </div>
          </div>

          {/* Map amenity legend */}
          <div
            className="absolute bottom-20 right-4 rounded-xl p-3"
            style={{ background: 'rgba(255,255,255,0.95)', boxShadow: '0 4px 20px rgba(0,0,0,0.12)', zIndex: 25 }}
          >
            <p style={{ fontSize: 10, fontWeight: 700, color: '#374151', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Map Layers</p>
            {[
              ['🏨', 'Hotels'], ['🍽️', 'Food'], ['⛽', 'Fuel'], ['🅿️', 'Parking'],
              ['⚡', 'EV Charge'], ['🚌', 'Transit'],
            ].map(([icon, label]) => (
              <div key={label} className="flex items-center gap-2 mb-1">
                <span style={{ fontSize: 12 }}>{icon}</span>
                <span style={{ fontSize: 11, color: '#6b7280' }}>{label}</span>
              </div>
            ))}
          </div>

          {/* Route planner panel */}
          {showRoutePanel && selectedIds.length > 0 && (
            <div
              className="absolute top-4 left-4 rounded-2xl overflow-hidden"
              style={{ width: 280, background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(20px)', boxShadow: '0 16px 48px rgba(0,0,0,0.2)', zIndex: 30 }}
            >
              <div className="px-4 py-3 flex items-center justify-between" style={{ background: 'linear-gradient(135deg, #1e3a8a, #1d4ed8)' }}>
                <p style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>🗺 Route Planner</p>
                <button onClick={() => setShowRoutePanel(false)} style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16 }}>✕</button>
              </div>
              <div style={{ padding: '12px 14px' }}>
                {selectedAttractions.map((a, i) => (
                  <div key={a.id} className="flex items-center gap-3 mb-3">
                    <div className="flex-shrink-0 flex flex-col items-center">
                      <div className="flex items-center justify-center rounded-full text-white font-bold text-xs" style={{ width: 22, height: 22, background: '#1d4ed8' }}>{i + 1}</div>
                      {i < selectedAttractions.length - 1 && <div style={{ width: 2, height: 16, background: '#dbeafe', margin: '2px 0' }} />}
                    </div>
                    <div>
                      <p style={{ fontSize: 12, fontWeight: 700, color: '#1a1208' }}>{a.name}</p>
                      <p style={{ fontSize: 10, color: '#9ca3af' }}>{a.distance} km · {a.travelCar}</p>
                    </div>
                    <button onClick={() => toggleSelect(a.id)} style={{ marginLeft: 'auto', color: '#9ca3af', fontSize: 13 }}>✕</button>
                  </div>
                ))}

                <div className="rounded-xl p-3 mt-2 grid grid-cols-2 gap-2" style={{ background: '#f8fafc' }}>
                  {[
                    ['🗺 Total Distance', `${totalDistance.toFixed(1)} km`],
                    ['⏱ Est. Time', `${Math.round(totalDistance * 3)} min`],
                    ['⛽ Fuel Cost', `₹${Math.round(totalDistance * 6)}`],
                    ['🎫 Entry Fees', totalFees ? `₹${totalFees}` : 'Free'],
                  ].map(([label, val]) => (
                    <div key={label} className="text-center">
                      <p style={{ fontSize: 10, color: '#9ca3af' }}>{label}</p>
                      <p style={{ fontSize: 13, fontWeight: 700, color: '#1a1208' }}>{val}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex flex-col gap-2">
                  <button className="w-full py-2.5 rounded-xl text-sm font-bold text-white" style={{ background: 'linear-gradient(135deg, #ea580c, #f97316)' }}>
                    🚀 Start Journey
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button className="py-2 rounded-xl text-xs font-bold" style={{ background: '#eff6ff', color: '#1d4ed8' }}>📅 1-Day Plan</button>
                    <button className="py-2 rounded-xl text-xs font-bold" style={{ background: '#f0fdf4', color: '#16a34a' }}>📅 2-Day Plan</button>
                  </div>
                  <button className="py-2 rounded-xl text-xs font-semibold" style={{ background: '#f8fafc', color: '#6b7280' }}>💾 Save Itinerary</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Bottom floating info bar ── */}
      <div
        className="flex-shrink-0 flex items-center justify-between px-6"
        style={{
          height: 54, background: 'rgba(15,23,42,0.98)', borderTop: '1px solid rgba(255,255,255,0.08)',
          zIndex: 30,
        }}
      >
        {[
          { label: 'Places Found', value: filtered.length.toString() },
          { label: 'Avg Rating', value: `★ ${avgRating}` },
          { label: 'Selected', value: `${selectedIds.length} places` },
          { label: 'Total Distance', value: `${totalDistance.toFixed(1)} km` },
          { label: 'Est. Fees', value: totalFees ? `₹${totalFees}` : '–' },
          { label: 'Map Mode', value: mapLayer },
        ].map(({ label, value }) => (
          <div key={label} className="text-center">
            <div style={{ fontSize: 16, fontWeight: 700, color: '#f1f5f9' }}>{value}</div>
            <div style={{ fontSize: 10, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
