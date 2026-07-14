import { GUIDES } from '../data/mockData'

const DIFFICULTY_COLORS = {
  Fácil: '#00FF88',
  Médio: '#FF7A18',
  Difícil: '#FF2E93',
  Expert: '#8B5CF6',
}

export default function GuidesSection() {
  return (
    <section
      id="guides"
      style={{
        background: '#07070A',
        padding: '100px 32px',
        borderTop: '1px solid rgba(255,255,255,0.04)',
      }}
    >
      <div style={{ maxWidth: 1440, margin: '0 auto' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            marginBottom: 48,
          }}
        >
          <div>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', color: '#FF7A18', textTransform: 'uppercase', marginBottom: 8 }}>
              Aprenda tudo
            </p>
            <h2
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: 'clamp(36px, 5vw, 56px)',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
                color: '#F5F5F7',
                margin: 0,
              }}
            >
              GUIAS EM DESTAQUE
            </h2>
          </div>
          <a href="#" style={{ fontSize: 13, fontWeight: 600, color: '#FF7A18', textDecoration: 'none', letterSpacing: '0.08em', borderBottom: '1px solid rgba(255,122,24,0.4)', paddingBottom: 2 }}>
            TODOS OS GUIAS →
          </a>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 16,
          }}
        >
          {GUIDES.map((guide) => {
            const diffColor = DIFFICULTY_COLORS[guide.difficulty]
            return (
              <div
                key={guide.id}
                className="card-hover"
                style={{
                  background: '#121218',
                  borderRadius: 14,
                  overflow: 'hidden',
                  cursor: 'pointer',
                  border: '1px solid rgba(255,255,255,0.05)',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* Image */}
                <div style={{ height: 140, overflow: 'hidden', position: 'relative', background: '#1a1a24' }}>
                  <img
                    src={guide.image}
                    alt={guide.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                      filter: 'brightness(0.7) saturate(1.2)',
                      transition: 'transform 0.4s ease, filter 0.3s',
                    }}
                    onMouseEnter={(e) => {
                      ;(e.currentTarget as HTMLImageElement).style.transform = 'scale(1.1)'
                      ;(e.currentTarget as HTMLImageElement).style.filter = 'brightness(0.85) saturate(1.3)'
                    }}
                    onMouseLeave={(e) => {
                      ;(e.currentTarget as HTMLImageElement).style.transform = 'scale(1)'
                      ;(e.currentTarget as HTMLImageElement).style.filter = 'brightness(0.7) saturate(1.2)'
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      top: 12,
                      right: 12,
                      background: `${diffColor}22`,
                      border: `1px solid ${diffColor}`,
                      borderRadius: 6,
                      padding: '3px 10px',
                      fontSize: 10,
                      fontWeight: 700,
                      color: diffColor,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {guide.difficulty}
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      top: 12,
                      left: 12,
                      fontSize: 22,
                    }}
                  >
                    {guide.icon}
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: '18px 20px', flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <h3
                    style={{
                      fontFamily: "'Oswald', sans-serif",
                      fontSize: 18,
                      fontWeight: 600,
                      letterSpacing: '0.03em',
                      color: '#F5F5F7',
                      margin: 0,
                      lineHeight: 1.2,
                    }}
                  >
                    {guide.title}
                  </h3>
                  <p style={{ fontSize: 12, color: 'rgba(245,245,247,0.45)', margin: 0, lineHeight: 1.5, flex: 1 }}>
                    {guide.description}
                  </p>

                  {/* Meta */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, color: 'rgba(245,245,247,0.35)' }}>
                    <span>⏱ {guide.duration}</span>
                    <span style={{ color: diffColor }}>{guide.completion}% concluídos</span>
                  </div>

                  {/* Progress bar */}
                  <div
                    style={{
                      width: '100%',
                      height: 3,
                      background: 'rgba(255,255,255,0.06)',
                      borderRadius: 2,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${guide.completion}%`,
                        height: '100%',
                        background: `linear-gradient(90deg, ${diffColor}, ${diffColor}88)`,
                        borderRadius: 2,
                      }}
                    />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 1100px) {
          #guides .grid-4 { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          #guides .grid-4 { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
