import { useState } from 'react'
import { CHARACTERS } from '../data/mockData'

export default function CharactersSection() {
  const [active, setActive] = useState(0)
  const char = CHARACTERS[active]

  return (
    <section
      id="characters"
      style={{
        background: '#07070A',
        padding: '100px 32px',
        borderTop: '1px solid rgba(255,255,255,0.04)',
        position: 'relative',
        overflow: 'hidden',
        transition: 'background 0.6s ease',
      }}
    >
      {/* Ambient glow */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          right: '10%',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: char.accent,
          opacity: 0.04,
          filter: 'blur(120px)',
          transition: 'background 0.6s ease',
          pointerEvents: 'none',
        }}
        aria-hidden
      />

      <div style={{ maxWidth: 1440, margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <div style={{ marginBottom: 60 }}>
          <p
            style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.2em',
              color: char.accent,
              textTransform: 'uppercase',
              marginBottom: 8,
              transition: 'color 0.4s',
            }}
          >
            Protagonistas & Antagonistas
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
            PERSONAGENS
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 60, alignItems: 'center' }}>
          {/* Character Cards row */}
          <div style={{ display: 'flex', gap: 16 }}>
            {CHARACTERS.map((c, i) => (
              <div
                key={c.id}
                onClick={() => setActive(i)}
                style={{
                  flex: i === active ? 1.6 : 1,
                  borderRadius: 16,
                  overflow: 'hidden',
                  cursor: 'pointer',
                  position: 'relative',
                  minHeight: 420,
                  border: i === active ? `1px solid ${c.accent}` : '1px solid rgba(255,255,255,0.06)',
                  transition: 'flex 0.4s ease, border-color 0.4s',
                  boxShadow: i === active ? `0 0 30px ${c.accent}25` : 'none',
                }}
              >
                <img
                  src={c.image}
                  alt={c.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'top center',
                    filter: i === active ? 'brightness(0.7)' : 'brightness(0.35) saturate(0.5)',
                    transition: 'filter 0.4s',
                    position: 'absolute',
                    inset: 0,
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: i === active
                      ? `linear-gradient(to top, ${c.accent}50 0%, transparent 60%)`
                      : 'linear-gradient(to top, rgba(7,7,10,0.8) 0%, transparent 60%)',
                    transition: 'background 0.4s',
                  }}
                />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 18px' }}>
                  <div
                    style={{
                      fontSize: 9,
                      fontWeight: 700,
                      letterSpacing: '0.2em',
                      color: i === active ? c.accent : 'rgba(245,245,247,0.4)',
                      textTransform: 'uppercase',
                      marginBottom: 4,
                      transition: 'color 0.4s',
                    }}
                  >
                    {c.role}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Oswald', sans-serif",
                      fontSize: i === active ? 20 : 15,
                      fontWeight: 700,
                      color: i === active ? '#F5F5F7' : 'rgba(245,245,247,0.5)',
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase',
                      transition: 'all 0.4s',
                    }}
                  >
                    {c.name}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Detail panel */}
          <div
            style={{
              padding: '40px 0',
              transition: 'all 0.4s',
            }}
            key={char.id}
          >
            <div
              style={{
                display: 'inline-block',
                background: `${char.accent}18`,
                border: `1px solid ${char.accent}50`,
                color: char.accent,
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: '0.18em',
                padding: '5px 14px',
                borderRadius: 100,
                marginBottom: 24,
                textTransform: 'uppercase',
              }}
            >
              {char.role}
            </div>

            <h3
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: 'clamp(40px, 5vw, 64px)',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
                color: '#F5F5F7',
                margin: '0 0 24px',
                lineHeight: 0.95,
              }}
            >
              {char.name}
            </h3>

            <p
              style={{
                fontSize: 16,
                color: 'rgba(245,245,247,0.65)',
                lineHeight: 1.7,
                marginBottom: 32,
                maxWidth: 460,
              }}
            >
              {char.bio}
            </p>

            <blockquote
              style={{
                borderLeft: `3px solid ${char.accent}`,
                paddingLeft: 20,
                margin: '0 0 36px',
              }}
            >
              <p
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: 22,
                  fontWeight: 600,
                  color: '#F5F5F7',
                  fontStyle: 'italic',
                  letterSpacing: '0.02em',
                  margin: 0,
                }}
              >
                "{char.quote}"
              </p>
            </blockquote>

            <button
              style={{
                background: `linear-gradient(135deg, ${char.accent}, ${char.accent}99)`,
                border: 'none',
                color: '#fff',
                fontWeight: 700,
                fontSize: 13,
                letterSpacing: '0.12em',
                padding: '14px 32px',
                borderRadius: 10,
                cursor: 'pointer',
                textTransform: 'uppercase',
                boxShadow: `0 0 25px ${char.accent}40`,
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              onMouseEnter={(e) => {
                ;(e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)'
                ;(e.currentTarget as HTMLButtonElement).style.boxShadow = `0 0 40px ${char.accent}60`
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)'
                ;(e.currentTarget as HTMLButtonElement).style.boxShadow = `0 0 25px ${char.accent}40`
              }}
            >
              Conhecer personagem →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
