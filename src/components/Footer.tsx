const NAV_COLS = [
  {
    title: 'Explorar',
    links: ['Início', 'Notícias', 'Guias', 'Mapa Interativo', 'Missões'],
  },
  {
    title: 'Banco de Dados',
    links: ['Veículos', 'Personagens', 'Armas', 'Propriedades', 'Missões'],
  },
  {
    title: 'Comunidade',
    links: ['Descobertas', 'Ranking', 'Desafios', 'Screenshots', 'Guias Votados'],
  },
  {
    title: 'Portal',
    links: ['Sobre nós', 'Contato', 'Política de Privacidade', 'Termos de Uso', 'Parcerias'],
  },
]

const SOCIALS = [
  { label: 'X / Twitter', icon: '𝕏', href: '#' },
  { label: 'Discord', icon: '💬', href: '#' },
  { label: 'YouTube', icon: '▶', href: '#' },
  { label: 'Instagram', icon: '◻', href: '#' },
  { label: 'TikTok', icon: '◈', href: '#' },
]

const LANGS = ['🇧🇷 Português', '🇺🇸 English', '🇪🇸 Español']

export default function Footer() {
  return (
    <footer
      style={{
        background: '#070709',
        borderTop: '1px solid rgba(255,46,147,0.1)',
        padding: '80px 32px 40px',
      }}
    >
      <div style={{ maxWidth: 1440, margin: '0 auto' }}>
        {/* Top row */}
        <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: 80, marginBottom: 64 }}>
          {/* Logo & tagline */}
          <div>
            <div style={{ marginBottom: 16 }}>
              <span
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontWeight: 700,
                  fontSize: 22,
                  letterSpacing: '0.12em',
                  color: '#F5F5F7',
                }}
              >
                VICE
                <span style={{ color: '#FF2E93', textShadow: '0 0 10px rgba(255,46,147,0.6)', marginLeft: 6 }}>
                  CITY
                </span>
                <span style={{ fontSize: 11, fontWeight: 500, color: 'rgba(245,245,247,0.35)', marginLeft: 8, letterSpacing: '0.2em' }}>
                  GUIDE
                </span>
              </span>
            </div>
            <p style={{ fontSize: 13, color: 'rgba(245,245,247,0.4)', lineHeight: 1.7, marginBottom: 24 }}>
              O guia definitivo para conquistar Vice City. Notícias, mapas, guias e ferramentas para jogadores de GTA 6.
            </p>
            {/* Socials */}
            <div style={{ display: 'flex', gap: 8 }}>
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  style={{
                    width: 36,
                    height: 36,
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 8,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'rgba(245,245,247,0.45)',
                    textDecoration: 'none',
                    fontSize: 13,
                    transition: 'background 0.2s, color 0.2s, border-color 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement
                    el.style.background = 'rgba(255,46,147,0.12)'
                    el.style.borderColor = 'rgba(255,46,147,0.3)'
                    el.style.color = '#FF2E93'
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement
                    el.style.background = 'rgba(255,255,255,0.05)'
                    el.style.borderColor = 'rgba(255,255,255,0.08)'
                    el.style.color = 'rgba(245,245,247,0.45)'
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 40 }}>
            {NAV_COLS.map((col) => (
              <div key={col.title}>
                <h4
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: 13,
                    fontWeight: 700,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'rgba(245,245,247,0.55)',
                    margin: '0 0 16px',
                  }}
                >
                  {col.title}
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {col.links.map((link) => (
                    <a
                      key={link}
                      href="#"
                      style={{
                        fontSize: 13,
                        color: 'rgba(245,245,247,0.35)',
                        textDecoration: 'none',
                        transition: 'color 0.2s',
                      }}
                      onMouseEnter={(e) =>
                        ((e.currentTarget as HTMLAnchorElement).style.color = '#FF2E93')
                      }
                      onMouseLeave={(e) =>
                        ((e.currentTarget as HTMLAnchorElement).style.color = 'rgba(245,245,247,0.35)')
                      }
                    >
                      {link}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: 'rgba(255,255,255,0.05)', marginBottom: 28 }} />

        {/* Bottom row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 24,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ maxWidth: 640 }}>
            <p style={{ fontSize: 11, color: 'rgba(245,245,247,0.2)', lineHeight: 1.7, margin: 0 }}>
              <strong style={{ color: 'rgba(245,245,247,0.35)' }}>AVISO LEGAL:</strong> Vice City Guide é um portal de fãs independente e não é afiliado, patrocinado ou endossado pela Rockstar Games, Take-Two Interactive ou qualquer empresa associada. Grand Theft Auto e GTA são marcas registradas de seus respectivos proprietários. Todo o conteúdo deste portal é criado por fãs para fins informativos e de entretenimento.
            </p>
            <p style={{ fontSize: 11, color: 'rgba(245,245,247,0.15)', marginTop: 10 }}>
              © 2026 Vice City Guide. Todos os direitos reservados. · Política de Privacidade · Termos de Uso
            </p>
          </div>

          {/* Language selector */}
          <select
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 8,
              color: 'rgba(245,245,247,0.45)',
              fontSize: 12,
              padding: '8px 14px',
              cursor: 'pointer',
              outline: 'none',
            }}
            aria-label="Selecionar idioma"
          >
            {LANGS.map((l) => (
              <option key={l} value={l} style={{ background: '#121218' }}>
                {l}
              </option>
            ))}
          </select>
        </div>
      </div>
    </footer>
  )
}
