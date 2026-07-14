import { useState, useEffect } from 'react'

const TARGET = new Date('2026-10-26T00:00:00')

function useCountdown() {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 })
  useEffect(() => {
    const tick = () => {
      const diff = TARGET.getTime() - Date.now()
      if (diff <= 0) return
      const d = Math.floor(diff / 86400000)
      const h = Math.floor((diff % 86400000) / 3600000)
      const m = Math.floor((diff % 3600000) / 60000)
      const s = Math.floor((diff % 60000) / 1000)
      setTime({ d, h, m, s })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return time
}

const pad = (n: number) => String(n).padStart(2, '0')

export default function Hero() {
  const { d, h, m, s } = useCountdown()

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background: '#07070A',
      }}
    >
      {/* Background photo */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'url(https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1920&h=1080&fit=crop&auto=format)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.25) saturate(1.3)',
          transform: 'scale(1.05)',
        }}
        aria-hidden
      />

      {/* Neon gradient overlays */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(135deg, rgba(255,46,147,0.18) 0%, rgba(7,7,10,0.6) 50%, rgba(139,92,246,0.15) 100%)',
        }}
        aria-hidden
      />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '40%',
          background: 'linear-gradient(to top, #07070A 0%, transparent 100%)',
        }}
        aria-hidden
      />

      {/* Grain texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
          opacity: 0.4,
          pointerEvents: 'none',
        }}
        aria-hidden
      />

      {/* Decorative neon lines */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          right: '8%',
          width: 1,
          height: '40%',
          background: 'linear-gradient(to bottom, transparent, rgba(255,46,147,0.6), transparent)',
        }}
        aria-hidden
      />
      <div
        style={{
          position: 'absolute',
          top: '20%',
          right: '18%',
          width: 1,
          height: '60%',
          background:
            'linear-gradient(to bottom, transparent, rgba(0,194,255,0.4), transparent)',
        }}
        aria-hidden
      />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          maxWidth: 1440,
          margin: '0 auto',
          padding: '120px 48px 80px',
          width: '100%',
        }}
      >
        <div style={{ maxWidth: 680 }}>
          {/* Eyebrow */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: 'rgba(255,46,147,0.1)',
              border: '1px solid rgba(255,46,147,0.3)',
              borderRadius: 100,
              padding: '6px 16px',
              marginBottom: 32,
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: '#FF2E93',
                boxShadow: '0 0 8px #FF2E93',
                animation: 'neon-pulse 2s infinite',
                display: 'block',
              }}
            />
            <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', color: '#FF2E93' }}>
              PORTAL NÃO OFICIAL · GTA 6
            </span>
          </div>

          {/* Headline */}
          <h1
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 700,
              fontSize: 'clamp(72px, 10vw, 130px)',
              lineHeight: 0.88,
              letterSpacing: '0.02em',
              textTransform: 'uppercase',
              margin: 0,
              marginBottom: 8,
              color: '#F5F5F7',
            }}
          >
            DOMINE
          </h1>
          <h1
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 700,
              fontSize: 'clamp(72px, 10vw, 130px)',
              lineHeight: 0.88,
              letterSpacing: '0.02em',
              textTransform: 'uppercase',
              margin: 0,
              marginBottom: 40,
              color: '#FF2E93',
              textShadow: '0 0 30px rgba(255,46,147,0.6), 0 0 60px rgba(255,46,147,0.2)',
            }}
          >
            VICE CITY
          </h1>

          {/* Sub */}
          <p
            style={{
              fontSize: 17,
              lineHeight: 1.65,
              color: 'rgba(245,245,247,0.7)',
              maxWidth: 520,
              margin: '0 0 40px',
            }}
          >
            Guias, mapas, missões, veículos, segredos e tudo o que você precisa para explorar GTA 6 em profundidade.
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 56 }}>
            <a
              href="#guides"
              style={{
                background: 'linear-gradient(135deg, #FF2E93, #8B5CF6)',
                color: '#fff',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: 13,
                letterSpacing: '0.12em',
                padding: '14px 32px',
                borderRadius: 10,
                boxShadow: '0 0 30px rgba(255,46,147,0.4)',
                transition: 'transform 0.2s, box-shadow 0.2s',
                textTransform: 'uppercase',
              }}
              onMouseEnter={(e) => {
                ;(e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)'
                ;(e.currentTarget as HTMLAnchorElement).style.boxShadow =
                  '0 0 50px rgba(255,46,147,0.6)'
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)'
                ;(e.currentTarget as HTMLAnchorElement).style.boxShadow =
                  '0 0 30px rgba(255,46,147,0.4)'
              }}
            >
              Começar a explorar
            </a>
            <a
              href="#news"
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.15)',
                color: '#F5F5F7',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: 13,
                letterSpacing: '0.1em',
                padding: '14px 28px',
                borderRadius: 10,
                transition: 'background 0.2s, border-color 0.2s',
                textTransform: 'uppercase',
              }}
              onMouseEnter={(e) => {
                ;(e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.1)'
                ;(e.currentTarget as HTMLAnchorElement).style.borderColor =
                  'rgba(255,255,255,0.25)'
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.06)'
                ;(e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.15)'
              }}
            >
              Últimas notícias
            </a>
          </div>

          {/* Countdown */}
          <div>
            <p
              style={{
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.15em',
                color: 'rgba(245,245,247,0.35)',
                textTransform: 'uppercase',
                marginBottom: 12,
              }}
            >
              Lançamento no PC
            </p>
            <div style={{ display: 'flex', gap: 16 }}>
              {[
                { label: 'DIAS', value: d },
                { label: 'HORAS', value: h },
                { label: 'MIN', value: m },
                { label: 'SEG', value: s },
              ].map(({ label, value }) => (
                <div key={label} style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      fontFamily: "'Oswald', sans-serif",
                      fontSize: 40,
                      fontWeight: 700,
                      color: '#FF2E93',
                      textShadow: '0 0 20px rgba(255,46,147,0.5)',
                      lineHeight: 1,
                      minWidth: 56,
                    }}
                  >
                    {pad(value)}
                  </div>
                  <div
                    style={{
                      fontSize: 9,
                      letterSpacing: '0.15em',
                      color: 'rgba(245,245,247,0.3)',
                      marginTop: 4,
                    }}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: 32,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          animation: 'scroll-bounce 2s ease-in-out infinite',
        }}
        aria-hidden
      >
        <span style={{ fontSize: 10, letterSpacing: '0.15em', color: 'rgba(245,245,247,0.3)' }}>
          SCROLL
        </span>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="2"
        >
          <path d="M12 5v14M5 12l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  )
}
