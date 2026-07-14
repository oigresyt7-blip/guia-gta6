import { useState, useEffect } from 'react'

const NAV_LINKS = ['Início', 'Notícias', 'Guias', 'Mapa', 'Missões', 'Veículos', 'Personagens', 'Comunidade']

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: scrolled ? 'rgba(7,7,10,0.96)' : 'rgba(7,7,10,0.75)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: scrolled
            ? '1px solid rgba(255,46,147,0.2)'
            : '1px solid rgba(255,255,255,0.04)',
          transition: 'all 0.3s ease',
        }}
      >
        <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', height: 64, gap: 32 }}>
            {/* Logo */}
            <a
              href="#"
              style={{ textDecoration: 'none', flexShrink: 0 }}
              aria-label="Vice City Guide"
            >
              <span
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontWeight: 700,
                  fontSize: 20,
                  letterSpacing: '0.12em',
                  color: '#F5F5F7',
                }}
              >
                VICE
                <span
                  style={{
                    color: '#FF2E93',
                    textShadow: '0 0 10px rgba(255,46,147,0.7)',
                    marginLeft: 6,
                  }}
                >
                  CITY
                </span>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 500,
                    color: 'rgba(245,245,247,0.4)',
                    marginLeft: 8,
                    letterSpacing: '0.2em',
                    verticalAlign: 'middle',
                  }}
                >
                  GUIDE
                </span>
              </span>
            </a>

            {/* Desktop Nav */}
            <nav style={{ display: 'flex', gap: 4, flex: 1 }} aria-label="Menu principal">
              {NAV_LINKS.map((link) => (
                <a
                  key={link}
                  href="#"
                  style={{
                    color: 'rgba(245,245,247,0.6)',
                    textDecoration: 'none',
                    fontSize: 13,
                    fontWeight: 500,
                    letterSpacing: '0.06em',
                    padding: '4px 10px',
                    borderRadius: 6,
                    transition: 'color 0.2s, background 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLAnchorElement).style.color = '#FF2E93'
                    ;(e.currentTarget as HTMLAnchorElement).style.background =
                      'rgba(255,46,147,0.08)'
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLAnchorElement).style.color = 'rgba(245,245,247,0.6)'
                    ;(e.currentTarget as HTMLAnchorElement).style.background = 'transparent'
                  }}
                >
                  {link}
                </a>
              ))}
            </nav>

            {/* Right actions */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
              {/* Search */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'rgba(245,245,247,0.5)',
                  cursor: 'pointer',
                  padding: 8,
                  borderRadius: 8,
                  transition: 'color 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                }}
                aria-label="Pesquisar"
              >
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
                </svg>
              </button>

              {/* Explore Map CTA */}
              <a
                href="#map"
                style={{
                  background: 'linear-gradient(135deg, #FF2E93, #8B5CF6)',
                  color: '#fff',
                  textDecoration: 'none',
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  padding: '8px 16px',
                  borderRadius: 8,
                  whiteSpace: 'nowrap',
                  boxShadow: '0 0 16px rgba(255,46,147,0.3)',
                  transition: 'opacity 0.2s, box-shadow 0.2s',
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLAnchorElement).style.boxShadow =
                    '0 0 28px rgba(255,46,147,0.5)'
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLAnchorElement).style.boxShadow =
                    '0 0 16px rgba(255,46,147,0.3)'
                }}
              >
                EXPLORAR MAPA
              </a>

              {/* Profile */}
              <button
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'rgba(245,245,247,0.7)',
                  cursor: 'pointer',
                  padding: '6px 14px',
                  borderRadius: 8,
                  fontSize: 12,
                  fontWeight: 500,
                  letterSpacing: '0.05em',
                  transition: 'background 0.2s',
                }}
              >
                ENTRAR
              </button>

              {/* Mobile toggle */}
              <button
                onClick={() => setMobileOpen(true)}
                style={{
                  display: 'none',
                  background: 'transparent',
                  border: 'none',
                  color: '#F5F5F7',
                  cursor: 'pointer',
                  padding: 6,
                }}
                aria-label="Abrir menu"
                className="mobile-hamburger"
              >
                ☰
              </button>
            </div>
          </div>

          {/* Search bar dropdown */}
          {searchOpen && (
            <div
              style={{
                padding: '0 0 16px',
                animation: 'slide-up 0.2s ease',
              }}
            >
              <input
                type="search"
                placeholder="Pesquisar guias, missões, veículos, personagens..."
                autoFocus
                style={{
                  width: '100%',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,46,147,0.3)',
                  borderRadius: 10,
                  padding: '12px 20px',
                  color: '#F5F5F7',
                  fontSize: 15,
                  outline: 'none',
                }}
              />
            </div>
          )}
        </div>
      </header>

      {/* Mobile fullscreen menu */}
      {mobileOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 200,
            background: 'rgba(7,7,10,0.98)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 24,
          }}
        >
          <button
            onClick={() => setMobileOpen(false)}
            style={{
              position: 'absolute',
              top: 24,
              right: 24,
              background: 'transparent',
              border: 'none',
              color: '#F5F5F7',
              fontSize: 28,
              cursor: 'pointer',
            }}
            aria-label="Fechar menu"
          >
            ✕
          </button>
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href="#"
              onClick={() => setMobileOpen(false)}
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: 36,
                fontWeight: 700,
                letterSpacing: '0.1em',
                color: '#F5F5F7',
                textDecoration: 'none',
                textTransform: 'uppercase',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = '#FF2E93')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = '#F5F5F7')}
            >
              {link}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          nav { display: none !important; }
          .mobile-hamburger { display: flex !important; }
        }
        @media (max-width: 600px) {
          .header-cta { display: none !important; }
        }
      `}</style>
    </>
  )
}
