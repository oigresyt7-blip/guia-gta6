import { useState } from 'react'

const BENEFITS = [
  { icon: '🗞️', text: 'Notícias exclusivas antes de qualquer portal' },
  { icon: '🗺️', text: 'Alertas de novas descobertas no mapa' },
  { icon: '🏆', text: 'Desafios semanais com prêmios para membros' },
  { icon: '🚗', text: 'Guias de veículos raros antes do lançamento' },
]

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) setSubmitted(true)
  }

  return (
    <section
      style={{
        position: 'relative',
        padding: '100px 32px',
        overflow: 'hidden',
        background: '#07070A',
        borderTop: '1px solid rgba(255,255,255,0.04)',
      }}
    >
      {/* Background gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, rgba(255,46,147,0.08) 0%, rgba(139,92,246,0.06) 50%, rgba(0,194,255,0.04) 100%)',
          backgroundSize: '200% 200%',
          animation: 'gradient-shift 8s ease infinite',
        }}
        aria-hidden
      />

      {/* City silhouette */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '40%',
          backgroundImage:
            'url(https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1440&h=300&fit=crop&auto=format)',
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
          opacity: 0.06,
          filter: 'blur(1px)',
        }}
        aria-hidden
      />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '50%',
          background: 'linear-gradient(to top, #07070A 20%, transparent)',
        }}
        aria-hidden
      />

      <div style={{ maxWidth: 800, margin: '0 auto', position: 'relative', textAlign: 'center' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: 'rgba(255,46,147,0.1)',
            border: '1px solid rgba(255,46,147,0.3)',
            borderRadius: 100,
            padding: '6px 18px',
            marginBottom: 32,
          }}
        >
          <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.15em', color: '#FF2E93', textTransform: 'uppercase' }}>
            Comunidade exclusiva
          </span>
        </div>

        <h2
          style={{
            fontFamily: "'Oswald', sans-serif",
            fontSize: 'clamp(36px, 5vw, 64px)',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            color: '#F5F5F7',
            margin: '0 0 16px',
            lineHeight: 1.0,
          }}
        >
          NÃO PERCA NENHUMA<br />
          <span
            style={{
              color: '#FF2E93',
              textShadow: '0 0 30px rgba(255,46,147,0.5)',
            }}
          >
            DESCOBERTA DE VICE CITY
          </span>
        </h2>

        <p style={{ fontSize: 16, color: 'rgba(245,245,247,0.55)', margin: '0 0 48px', lineHeight: 1.6 }}>
          Junte-se a mais de 128.000 jogadores que já recebem conteúdo exclusivo diretamente no e-mail.
        </p>

        {/* Benefits */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 12,
            marginBottom: 48,
            textAlign: 'left',
          }}
        >
          {BENEFITS.map((b, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: 10,
                padding: '12px 16px',
              }}
            >
              <span style={{ fontSize: 20 }}>{b.icon}</span>
              <span style={{ fontSize: 13, color: 'rgba(245,245,247,0.65)', lineHeight: 1.4 }}>{b.text}</span>
            </div>
          ))}
        </div>

        {submitted ? (
          <div
            style={{
              background: 'rgba(0,255,136,0.1)',
              border: '1px solid rgba(0,255,136,0.3)',
              borderRadius: 14,
              padding: '28px',
              color: '#00FF88',
            }}
          >
            <div style={{ fontSize: 36, marginBottom: 8 }}>✓</div>
            <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 22, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              Você está dentro!
            </div>
            <div style={{ fontSize: 14, color: 'rgba(0,255,136,0.7)', marginTop: 6 }}>
              Bem-vindo à comunidade Vice City Guide.
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div
              style={{
                display: 'flex',
                gap: 10,
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,46,147,0.25)',
                borderRadius: 14,
                padding: 6,
                marginBottom: 14,
              }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                required
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: '#F5F5F7',
                  fontSize: 15,
                  padding: '10px 16px',
                }}
              />
              <button
                type="submit"
                style={{
                  background: 'linear-gradient(135deg, #FF2E93, #8B5CF6)',
                  border: 'none',
                  borderRadius: 10,
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: 13,
                  letterSpacing: '0.1em',
                  padding: '12px 28px',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  textTransform: 'uppercase',
                  boxShadow: '0 0 20px rgba(255,46,147,0.3)',
                  transition: 'box-shadow 0.2s',
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 35px rgba(255,46,147,0.5)')
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 20px rgba(255,46,147,0.3)')
                }
              >
                Entrar para a comunidade
              </button>
            </div>
            <p style={{ fontSize: 11, color: 'rgba(245,245,247,0.25)', letterSpacing: '0.04em' }}>
              Sem spam. Você pode cancelar a qualquer momento. Consulte nossa{' '}
              <a href="#" style={{ color: 'rgba(255,46,147,0.6)', textDecoration: 'none' }}>
                Política de Privacidade
              </a>
              .
            </p>
          </form>
        )}
      </div>
    </section>
  )
}
