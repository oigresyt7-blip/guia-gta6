import { COMMUNITY_POSTS } from '../data/mockData'

const LEADERBOARD = [
  { rank: 1, name: 'ViceKing_BR', points: 48920, badge: '👑' },
  { rank: 2, name: 'NeonRider_VC', points: 41340, badge: '🔥' },
  { rank: 3, name: 'LuciaFan22', points: 38770, badge: '⚡' },
  { rank: 4, name: 'MapMaster99', points: 31200, badge: '🗺️' },
  { rank: 5, name: 'VCHunter', points: 28540, badge: '🎯' },
]

const WEEKLY_CHALLENGE = {
  title: 'Desafio da Semana: Velocista',
  description: 'Complete 3 corridas ilegais em Vice City sem ser preso pela polícia. Ganhe 500 pontos e o badge exclusivo "Fantasma das Pistas".',
  reward: '500 pts + Badge Exclusivo',
  timeLeft: '2 dias restantes',
  participants: 1847,
}

export default function CommunitySection() {
  return (
    <section
      id="community"
      style={{
        background: '#0a0a10',
        padding: '100px 32px',
        borderTop: '1px solid rgba(255,255,255,0.04)',
      }}
    >
      <div style={{ maxWidth: 1440, margin: '0 auto' }}>
        <div style={{ marginBottom: 56 }}>
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', color: '#FF7A18', textTransform: 'uppercase', marginBottom: 8 }}>
            Comunidade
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
            O QUE A GALERA ESTÁ DESCOBRINDO
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 24 }}>
          {/* Posts feed */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {COMMUNITY_POSTS.map((post) => (
              <div
                key={post.id}
                className="card-hover"
                style={{
                  background: '#121218',
                  borderRadius: 16,
                  padding: '24px 28px',
                  border: '1px solid rgba(255,255,255,0.05)',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', gap: 14, marginBottom: 16 }}>
                  <img
                    src={post.avatar}
                    alt={post.author}
                    style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontWeight: 700, fontSize: 14, color: '#F5F5F7' }}>{post.author}</span>
                      {post.badge && (
                        <span
                          style={{
                            background: 'rgba(255,122,24,0.15)',
                            border: '1px solid rgba(255,122,24,0.4)',
                            color: '#FF7A18',
                            fontSize: 9,
                            fontWeight: 700,
                            letterSpacing: '0.1em',
                            padding: '2px 8px',
                            borderRadius: 4,
                            textTransform: 'uppercase',
                          }}
                        >
                          {post.badge}
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: 12, color: 'rgba(245,245,247,0.35)', marginTop: 2 }}>
                      {post.time}
                    </div>
                  </div>
                </div>

                <p style={{ fontSize: 14, color: 'rgba(245,245,247,0.75)', lineHeight: 1.6, margin: '0 0 16px' }}>
                  {post.content}
                </p>

                {post.image && (
                  <div style={{ borderRadius: 10, overflow: 'hidden', marginBottom: 16, height: 160 }}>
                    <img
                      src={post.image}
                      alt="Captura"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                )}

                <div style={{ display: 'flex', gap: 20 }}>
                  {[
                    { icon: '♥', count: post.likes, color: '#FF2E93' },
                    { icon: '💬', count: post.comments, color: '#00C2FF' },
                    { icon: '↗', count: null, color: 'rgba(245,245,247,0.35)' },
                  ].map(({ icon, count, color }) => (
                    <button
                      key={icon}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        background: 'none',
                        border: 'none',
                        color,
                        fontSize: 13,
                        cursor: 'pointer',
                        padding: 0,
                      }}
                    >
                      <span style={{ fontSize: 16 }}>{icon}</span>
                      {count !== null && (
                        <span style={{ fontWeight: 600, fontSize: 13 }}>
                          {count >= 1000 ? `${(count / 1000).toFixed(1)}K` : count}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Weekly Challenge */}
            <div
              style={{
                background: 'linear-gradient(135deg, rgba(255,122,24,0.12), rgba(139,92,246,0.12))',
                border: '1px solid rgba(255,122,24,0.25)',
                borderRadius: 16,
                padding: '28px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div
                  style={{
                    background: 'rgba(255,122,24,0.2)',
                    border: '1px solid rgba(255,122,24,0.4)',
                    color: '#FF7A18',
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: '0.15em',
                    padding: '4px 10px',
                    borderRadius: 6,
                    textTransform: 'uppercase',
                  }}
                >
                  🔥 Desafio Semanal
                </div>
                <span style={{ fontSize: 11, color: 'rgba(245,245,247,0.35)' }}>{WEEKLY_CHALLENGE.timeLeft}</span>
              </div>
              <h3
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: 22,
                  fontWeight: 700,
                  color: '#F5F5F7',
                  margin: '0 0 12px',
                  letterSpacing: '0.03em',
                }}
              >
                {WEEKLY_CHALLENGE.title}
              </h3>
              <p style={{ fontSize: 13, color: 'rgba(245,245,247,0.55)', lineHeight: 1.6, marginBottom: 20 }}>
                {WEEKLY_CHALLENGE.description}
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20, fontSize: 13 }}>
                <span style={{ color: '#FF7A18', fontWeight: 700 }}>🏆 {WEEKLY_CHALLENGE.reward}</span>
                <span style={{ color: 'rgba(245,245,247,0.4)' }}>{WEEKLY_CHALLENGE.participants.toLocaleString()} participantes</span>
              </div>
              <button
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #FF7A18, #FF2E93)',
                  border: 'none',
                  borderRadius: 10,
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: 13,
                  letterSpacing: '0.1em',
                  padding: '12px',
                  cursor: 'pointer',
                  textTransform: 'uppercase',
                  boxShadow: '0 0 20px rgba(255,122,24,0.3)',
                }}
              >
                Participar do Desafio
              </button>
            </div>

            {/* Leaderboard */}
            <div
              style={{
                background: '#121218',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: 16,
                padding: '28px',
              }}
            >
              <h3
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: 18,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#F5F5F7',
                  margin: '0 0 20px',
                }}
              >
                🏅 RANKING SEMANAL
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {LEADERBOARD.map((player) => {
                  const rankColors = ['#FFD700', '#C0C0C0', '#CD7F32', 'rgba(245,245,247,0.3)', 'rgba(245,245,247,0.3)']
                  return (
                    <div
                      key={player.rank}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 14,
                        padding: '10px 14px',
                        borderRadius: 10,
                        background: player.rank === 1 ? 'rgba(255,215,0,0.06)' : 'rgba(255,255,255,0.02)',
                        border: player.rank === 1 ? '1px solid rgba(255,215,0,0.2)' : '1px solid rgba(255,255,255,0.04)',
                      }}
                    >
                      <span style={{ fontSize: 18, width: 24, textAlign: 'center' }}>{player.badge}</span>
                      <span
                        style={{
                          fontFamily: "'Oswald', sans-serif",
                          fontSize: 22,
                          fontWeight: 700,
                          color: rankColors[player.rank - 1],
                          lineHeight: 1,
                          minWidth: 28,
                        }}
                      >
                        #{player.rank}
                      </span>
                      <span style={{ flex: 1, fontSize: 14, fontWeight: 600, color: '#F5F5F7' }}>
                        {player.name}
                      </span>
                      <span style={{ fontSize: 13, fontWeight: 700, color: rankColors[player.rank - 1] }}>
                        {player.points.toLocaleString()}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
