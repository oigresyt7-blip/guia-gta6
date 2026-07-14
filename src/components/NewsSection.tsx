import { NEWS } from '../data/mockData'

const CATEGORY_COLORS: Record<string, string> = {
  NOTÍCIAS: '#FF2E93',
  PERSONAGENS: '#8B5CF6',
  MAPA: '#00C2FF',
  VEÍCULOS: '#FF7A18',
  LANÇAMENTO: '#00FF88',
}

export default function NewsSection() {
  const featured = NEWS.find((n) => n.featured)!
  const secondary = NEWS.filter((n) => !n.featured)

  return (
    <section
      id="news"
      style={{
        background: '#07070A',
        padding: '100px 32px',
      }}
    >
      <div style={{ maxWidth: 1440, margin: '0 auto' }}>
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            marginBottom: 48,
          }}
        >
          <div>
            <p
              style={{
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.2em',
                color: '#FF2E93',
                textTransform: 'uppercase',
                marginBottom: 8,
              }}
            >
              Portal · Atualizações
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
              ÚLTIMAS NOTÍCIAS
            </h2>
          </div>
          <a
            href="#"
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: '#FF2E93',
              textDecoration: 'none',
              letterSpacing: '0.08em',
              borderBottom: '1px solid rgba(255,46,147,0.4)',
              paddingBottom: 2,
            }}
          >
            VER TODAS →
          </a>
        </div>

        {/* Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.6fr 1fr',
            gridTemplateRows: '1fr 1fr',
            gap: 16,
            minHeight: 520,
          }}
        >
          {/* Featured */}
          <div
            className="card-hover"
            style={{
              gridRow: '1 / 3',
              position: 'relative',
              borderRadius: 16,
              overflow: 'hidden',
              cursor: 'pointer',
              background: '#121218',
            }}
          >
            <img
              src={featured.image}
              alt={featured.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(to top, rgba(7,7,10,0.97) 0%, rgba(7,7,10,0.5) 50%, transparent 100%)',
              }}
            />
            <div
              style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '32px 36px' }}
            >
              <span
                style={{
                  display: 'inline-block',
                  background: CATEGORY_COLORS[featured.category] || '#FF2E93',
                  color: '#fff',
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  padding: '4px 10px',
                  borderRadius: 4,
                  marginBottom: 14,
                  textTransform: 'uppercase',
                }}
              >
                {featured.category}
              </span>
              <h3
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: 'clamp(22px, 2.5vw, 34px)',
                  fontWeight: 600,
                  color: '#F5F5F7',
                  margin: '0 0 12px',
                  lineHeight: 1.15,
                  letterSpacing: '0.02em',
                }}
              >
                {featured.title}
              </h3>
              <p style={{ fontSize: 14, color: 'rgba(245,245,247,0.6)', margin: '0 0 16px', lineHeight: 1.55 }}>
                {featured.summary}
              </p>
              <div style={{ display: 'flex', gap: 16, fontSize: 12, color: 'rgba(245,245,247,0.4)' }}>
                <span>{featured.date}</span>
                <span>·</span>
                <span>{featured.readTime} leitura</span>
              </div>
            </div>
          </div>

          {/* Secondary cards */}
          {secondary.map((item) => (
            <div
              key={item.id}
              className="card-hover"
              style={{
                background: '#121218',
                borderRadius: 14,
                overflow: 'hidden',
                cursor: 'pointer',
                display: 'flex',
                border: '1px solid rgba(255,255,255,0.04)',
              }}
            >
              <div style={{ flex: '0 0 120px', overflow: 'hidden' }}>
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    transition: 'transform 0.4s ease',
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLImageElement).style.transform = 'scale(1.08)')
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLImageElement).style.transform = 'scale(1)')
                  }
                />
              </div>
              <div style={{ flex: 1, padding: '20px 22px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <span
                    style={{
                      display: 'inline-block',
                      color: CATEGORY_COLORS[item.category] || '#FF2E93',
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: '0.15em',
                      marginBottom: 8,
                      textTransform: 'uppercase',
                    }}
                  >
                    {item.category}
                  </span>
                  <h3
                    style={{
                      fontFamily: "'Oswald', sans-serif",
                      fontSize: 17,
                      fontWeight: 600,
                      letterSpacing: '0.02em',
                      color: '#F5F5F7',
                      margin: 0,
                      lineHeight: 1.3,
                    }}
                  >
                    {item.title}
                  </h3>
                </div>
                <div style={{ fontSize: 11, color: 'rgba(245,245,247,0.35)', display: 'flex', gap: 10 }}>
                  <span>{item.date}</span>
                  <span>· {item.readTime}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
