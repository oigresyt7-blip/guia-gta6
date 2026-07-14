import { useState } from 'react'
import { MAP_MARKERS, CATEGORY_COLORS, CATEGORY_LABELS } from '../data/mockData'

const FILTERS = ['mission', 'vehicle', 'property', 'weapon', 'collectible', 'secret', 'event'] as const

const LOCATIONS = [
  { name: 'Praia de Leonida', type: 'secret', icon: '🌊' },
  { name: 'Centro de Vice City', type: 'mission', icon: '🏙️' },
  { name: 'Starfish Island', type: 'property', icon: '🏝️' },
  { name: 'Porto Everglades', type: 'vehicle', icon: '⚓' },
  { name: 'Little Havana', type: 'event', icon: '🎵' },
  { name: 'Zona Industrial', type: 'weapon', icon: '🏭' },
  { name: 'Airfield Vice', type: 'vehicle', icon: '✈️' },
  { name: 'Bayshore Ave', type: 'collectible', icon: '💎' },
]

export default function MapSection() {
  const [activeFilters, setActiveFilters] = useState<Set<string>>(new Set(FILTERS))
  const [zoom, setZoom] = useState(1)
  const [search, setSearch] = useState('')

  const toggleFilter = (f: string) => {
    const next = new Set(activeFilters)
    if (next.has(f)) {
      next.delete(f)
    } else {
      next.add(f)
    }
    setActiveFilters(next)
  }

  const visibleMarkers = MAP_MARKERS.filter(
    (m) =>
      activeFilters.has(m.category) &&
      (search === '' || m.label.toLowerCase().includes(search.toLowerCase()))
  )

  const found = MAP_MARKERS.filter((m) => m.found).length
  const total = MAP_MARKERS.length

  return (
    <section
      id="map"
      style={{
        background: '#0a0a10',
        padding: '100px 32px',
        borderTop: '1px solid rgba(255,255,255,0.04)',
      }}
    >
      <div style={{ maxWidth: 1440, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', color: '#00C2FF', textTransform: 'uppercase', marginBottom: 8 }}>
            Exploração
          </p>
          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: 'clamp(36px, 5vw, 56px)',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              color: '#F5F5F7',
              margin: '0 0 16px',
            }}
          >
            MAPA INTERATIVO
          </h2>
          <p style={{ fontSize: 15, color: 'rgba(245,245,247,0.5)', maxWidth: 500, margin: 0 }}>
            Explore cada canto de Vice City. Filtre por categoria e marque seus locais encontrados.
          </p>
        </div>

        {/* Filter pills */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
          {FILTERS.map((f) => {
            const active = activeFilters.has(f)
            const color = CATEGORY_COLORS[f]
            return (
              <button
                key={f}
                onClick={() => toggleFilter(f)}
                style={{
                  background: active ? `${color}22` : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${active ? color : 'rgba(255,255,255,0.08)'}`,
                  color: active ? color : 'rgba(245,245,247,0.45)',
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  padding: '7px 16px',
                  borderRadius: 100,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: active ? color : 'rgba(255,255,255,0.2)',
                    display: 'block',
                    boxShadow: active ? `0 0 6px ${color}` : 'none',
                  }}
                />
                {CATEGORY_LABELS[f]}
              </button>
            )
          })}
        </div>

        {/* Map area */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 280px',
            gap: 16,
            background: '#0d0d15',
            borderRadius: 20,
            border: '1px solid rgba(0,194,255,0.12)',
            overflow: 'hidden',
            boxShadow: '0 0 40px rgba(0,194,255,0.05)',
          }}
        >
          {/* Map canvas */}
          <div style={{ position: 'relative', overflow: 'hidden', minHeight: 480 }}>
            {/* Grid street base */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: '#0d0d15',
                backgroundImage: `
                  linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)
                `,
                backgroundSize: `${60 * zoom}px ${60 * zoom}px`,
                transition: 'background-size 0.3s',
              }}
            />

            {/* Districts */}
            {[
              { left: '0%', top: '5%', w: '30%', h: '55%', color: '#FF2E93', name: 'Little Havana', opacity: 0.07 },
              { left: '22%', top: '8%', w: '38%', h: '52%', color: '#8B5CF6', name: 'Downtown', opacity: 0.08 },
              { left: '55%', top: '2%', w: '45%', h: '65%', color: '#00C2FF', name: 'Zona Costeira', opacity: 0.07 },
              { left: '18%', top: '62%', w: '64%', h: '35%', color: '#FF7A18', name: 'Porto', opacity: 0.07 },
              { left: '0%', top: '60%', w: '22%', h: '40%', color: '#888', name: 'Industrial', opacity: 0.08 },
            ].map((d) => (
              <div
                key={d.name}
                style={{
                  position: 'absolute',
                  left: d.left,
                  top: d.top,
                  width: d.w,
                  height: d.h,
                  background: d.color,
                  opacity: d.opacity,
                  borderRadius: 8,
                }}
              />
            ))}

            {/* District labels */}
            {[
              { left: '6%', top: '30%', color: '#FF2E93', name: 'LITTLE HAVANA' },
              { left: '35%', top: '28%', color: '#8B5CF6', name: 'DOWNTOWN' },
              { left: '70%', top: '22%', color: '#00C2FF', name: 'ZONA COSTEIRA' },
              { left: '40%', top: '72%', color: '#FF7A18', name: 'PORTO' },
              { left: '5%', top: '75%', color: '#888', name: 'INDUSTRIAL' },
            ].map((l) => (
              <span
                key={l.name}
                style={{
                  position: 'absolute',
                  left: l.left,
                  top: l.top,
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  color: l.color,
                  opacity: 0.55,
                  textTransform: 'uppercase',
                  pointerEvents: 'none',
                }}
              >
                {l.name}
              </span>
            ))}

            {/* Markers */}
            {visibleMarkers.map((marker) => {
              const color = CATEGORY_COLORS[marker.category]
              return (
                <div
                  key={marker.id}
                  title={marker.label}
                  style={{
                    position: 'absolute',
                    left: `${marker.x}%`,
                    top: `${marker.y}%`,
                    transform: 'translate(-50%, -50%)',
                    cursor: 'pointer',
                  }}
                >
                  {/* Pulse ring */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: -6,
                      borderRadius: '50%',
                      border: `1px solid ${color}`,
                      animation: 'pulse-ring 2s ease-out infinite',
                      opacity: marker.found ? 0.4 : 0.7,
                    }}
                  />
                  {/* Dot */}
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      background: color,
                      boxShadow: `0 0 8px ${color}, 0 0 16px ${color}40`,
                      opacity: marker.found ? 0.5 : 1,
                      border: marker.found ? `1px solid ${color}` : 'none',
                    }}
                  />
                </div>
              )
            })}

            {/* Search overlay */}
            <div style={{ position: 'absolute', top: 16, left: 16, right: 16 }}>
              <div style={{ position: 'relative', maxWidth: 300 }}>
                <svg
                  style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', opacity: 0.4 }}
                  width="14"
                  height="14"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
                </svg>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Pesquisar local..."
                  style={{
                    width: '100%',
                    background: 'rgba(13,13,21,0.92)',
                    border: '1px solid rgba(0,194,255,0.2)',
                    borderRadius: 10,
                    padding: '10px 14px 10px 36px',
                    color: '#F5F5F7',
                    fontSize: 13,
                    outline: 'none',
                    backdropFilter: 'blur(10px)',
                  }}
                />
              </div>
            </div>

            {/* Zoom controls */}
            <div
              style={{
                position: 'absolute',
                bottom: 16,
                right: 16,
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
              }}
            >
              {[
                { label: '+', action: () => setZoom((z) => Math.min(z + 0.25, 2)) },
                { label: '−', action: () => setZoom((z) => Math.max(z - 0.25, 0.5)) },
              ].map(({ label, action }) => (
                <button
                  key={label}
                  onClick={action}
                  style={{
                    width: 36,
                    height: 36,
                    background: 'rgba(13,13,21,0.9)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 8,
                    color: '#F5F5F7',
                    fontSize: 18,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'monospace',
                  }}
                  aria-label={label === '+' ? 'Zoom in' : 'Zoom out'}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Progress */}
            <div
              style={{
                position: 'absolute',
                bottom: 16,
                left: 16,
                background: 'rgba(13,13,21,0.9)',
                border: '1px solid rgba(0,194,255,0.2)',
                borderRadius: 10,
                padding: '10px 16px',
                backdropFilter: 'blur(10px)',
              }}
            >
              <div style={{ fontSize: 11, color: 'rgba(245,245,247,0.4)', letterSpacing: '0.1em', marginBottom: 6 }}>
                PROGRESSO
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#00C2FF', marginBottom: 6 }}>
                {found} de {total} locais
              </div>
              <div
                style={{
                  width: 150,
                  height: 3,
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: 2,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${(found / total) * 100}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, #00C2FF, #8B5CF6)',
                    borderRadius: 2,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div
            style={{
              background: '#0a0a12',
              borderLeft: '1px solid rgba(255,255,255,0.05)',
              padding: '24px 20px',
              overflowY: 'auto',
              maxHeight: 480,
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', color: 'rgba(245,245,247,0.35)', textTransform: 'uppercase', marginBottom: 16 }}>
              Locais ({visibleMarkers.length})
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {LOCATIONS.map((loc) => {
                const color = CATEGORY_COLORS[loc.type]
                return (
                  <div
                    key={loc.name}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '10px 12px',
                      borderRadius: 10,
                      cursor: 'pointer',
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid rgba(255,255,255,0.04)',
                      transition: 'background 0.2s',
                    }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLDivElement).style.background = `${color}12`)
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.02)')
                    }
                  >
                    <span style={{ fontSize: 16 }}>{loc.icon}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: '#F5F5F7', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {loc.name}
                      </div>
                      <div style={{ fontSize: 10, color, letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 2 }}>
                        {CATEGORY_LABELS[loc.type]}
                      </div>
                    </div>
                    <div
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        background: color,
                        boxShadow: `0 0 6px ${color}`,
                        flexShrink: 0,
                      }}
                    />
                  </div>
                )
              })}
            </div>

            <a
              href="#"
              style={{
                display: 'block',
                marginTop: 20,
                background: 'linear-gradient(135deg, rgba(0,194,255,0.15), rgba(139,92,246,0.15))',
                border: '1px solid rgba(0,194,255,0.3)',
                borderRadius: 10,
                padding: '12px',
                textAlign: 'center',
                color: '#00C2FF',
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '0.1em',
                textDecoration: 'none',
                textTransform: 'uppercase',
              }}
            >
              Abrir Mapa Completo →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
