import { useEffect, useRef, useState } from 'react'

const STATS = [
  { icon: '🗞️', label: 'Guias publicados', value: 247, suffix: '' },
  { icon: '📍', label: 'Locais no mapa', value: 894, suffix: '' },
  { icon: '👥', label: 'Membros da comunidade', value: 128400, suffix: '+' },
  { icon: '🕹️', label: 'Missões documentadas', value: 312, suffix: '' },
  { icon: '🚀', label: 'Próximo evento', value: 3, suffix: 'dias' },
]

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const [current, setCurrent] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const duration = 1400
          const start = Date.now()
          const tick = () => {
            const p = Math.min((Date.now() - start) / duration, 1)
            const eased = 1 - Math.pow(1 - p, 3)
            setCurrent(Math.floor(eased * target))
            if (p < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.5 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [target])

  const fmt = (n: number) => (n >= 1000 ? (n / 1000).toFixed(1) + 'K' : String(n))

  return (
    <span ref={ref}>
      {fmt(current)}
      {suffix && suffix !== 'dias' ? suffix : ''}
      {suffix === 'dias' ? ' dias' : ''}
    </span>
  )
}

export default function StatsBar() {
  return (
    <section
      style={{
        background: 'rgba(18,18,24,0.95)',
        borderTop: '1px solid rgba(255,46,147,0.15)',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
        padding: '0 32px',
      }}
    >
      <div
        style={{
          maxWidth: 1440,
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 0,
        }}
      >
        {STATS.map((stat, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '24px 24px',
              borderRight: i < STATS.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
              flex: 1,
              minWidth: 160,
            }}
          >
            <span style={{ fontSize: 24 }} aria-hidden>
              {stat.icon}
            </span>
            <div>
              <div
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: 28,
                  fontWeight: 700,
                  color: '#FF2E93',
                  textShadow: '0 0 12px rgba(255,46,147,0.4)',
                  lineHeight: 1,
                }}
              >
                <AnimatedNumber target={stat.value} suffix={stat.suffix} />
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: 'rgba(245,245,247,0.4)',
                  letterSpacing: '0.06em',
                  marginTop: 3,
                  textTransform: 'uppercase',
                }}
              >
                {stat.label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
