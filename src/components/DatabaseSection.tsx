import { useState } from 'react'
import { VEHICLES, WEAPONS } from '../data/mockData'

type Tab = 'vehicles' | 'characters' | 'weapons' | 'properties' | 'missions'

const TABS: { key: Tab; label: string; icon: string }[] = [
  { key: 'vehicles', label: 'Veículos', icon: '🚗' },
  { key: 'characters', label: 'Personagens', icon: '👤' },
  { key: 'weapons', label: 'Armas', icon: '🔫' },
  { key: 'properties', label: 'Propriedades', icon: '🏠' },
  { key: 'missions', label: 'Missões', icon: '⭐' },
]

const RARITY_COLORS: Record<string, string> = {
  Comum: 'rgba(245,245,247,0.5)',
  Raro: '#00C2FF',
  Épico: '#8B5CF6',
  Lendário: '#FF7A18',
}

function StatBar({ label, value, color = '#FF2E93' }: { label: string; value: number; color?: string }) {
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'rgba(245,245,247,0.4)', marginBottom: 4, letterSpacing: '0.06em' }}>
        <span>{label}</span>
        <span style={{ color }}>{value}</span>
      </div>
      <div style={{ height: 3, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
        <div
          style={{
            width: `${value}%`,
            height: '100%',
            background: `linear-gradient(90deg, ${color}, ${color}88)`,
            borderRadius: 2,
            transition: 'width 0.6s ease',
          }}
        />
      </div>
    </div>
  )
}

function VehicleCard({ v }: { v: typeof VEHICLES[0] }) {
  const rarityColor = RARITY_COLORS[v.rarity]
  return (
    <div
      className="card-hover"
      style={{
        background: '#121218',
        borderRadius: 14,
        overflow: 'hidden',
        border: '1px solid rgba(255,255,255,0.05)',
        cursor: 'pointer',
      }}
    >
      <div style={{ height: 160, overflow: 'hidden', position: 'relative', background: '#1a1a24' }}>
        <img
          src={v.image}
          alt={v.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.75) saturate(1.2)' }}
        />
        <div style={{ position: 'absolute', top: 12, left: 12 }}>
          <span
            style={{
              background: `${rarityColor}22`,
              border: `1px solid ${rarityColor}`,
              color: rarityColor,
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.1em',
              padding: '3px 10px',
              borderRadius: 6,
              textTransform: 'uppercase',
            }}
          >
            {v.rarity}
          </span>
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '50%',
            background: 'linear-gradient(to top, #121218, transparent)',
          }}
        />
      </div>
      <div style={{ padding: '18px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
          <div>
            <h3 style={{ fontFamily: "'Oswald', sans-serif", fontSize: 18, fontWeight: 600, color: '#F5F5F7', margin: 0, letterSpacing: '0.03em' }}>
              {v.name}
            </h3>
            <span style={{ fontSize: 11, color: 'rgba(245,245,247,0.35)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{v.type}</span>
          </div>
          <span style={{ fontSize: 13, fontWeight: 700, color: '#00FF88' }}>{v.price}</span>
        </div>
        <div style={{ marginTop: 14 }}>
          <StatBar label="Velocidade" value={v.speed} color="#FF2E93" />
          <StatBar label="Aceleração" value={v.acceleration} color="#8B5CF6" />
          <StatBar label="Frenagem" value={v.braking} color="#00C2FF" />
          <StatBar label="Controle" value={v.handling} color="#FF7A18" />
        </div>
        <button
          style={{
            marginTop: 14,
            width: '100%',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 8,
            color: 'rgba(245,245,247,0.6)',
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: '0.08em',
            padding: '9px',
            cursor: 'pointer',
            transition: 'background 0.2s, border-color 0.2s, color 0.2s',
            textTransform: 'uppercase',
          }}
          onMouseEnter={(e) => {
            ;(e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,46,147,0.1)'
            ;(e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,46,147,0.4)'
            ;(e.currentTarget as HTMLButtonElement).style.color = '#FF2E93'
          }}
          onMouseLeave={(e) => {
            ;(e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.04)'
            ;(e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.08)'
            ;(e.currentTarget as HTMLButtonElement).style.color = 'rgba(245,245,247,0.6)'
          }}
        >
          Ver Detalhes
        </button>
      </div>
    </div>
  )
}

function WeaponCard({ w }: { w: typeof WEAPONS[0] }) {
  const rarityColor = RARITY_COLORS[w.rarity]
  return (
    <div
      className="card-hover"
      style={{
        background: '#121218',
        borderRadius: 14,
        padding: '24px',
        border: '1px solid rgba(255,255,255,0.05)',
        cursor: 'pointer',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div>
          <h3 style={{ fontFamily: "'Oswald', sans-serif", fontSize: 20, fontWeight: 600, color: '#F5F5F7', margin: '0 0 4px', letterSpacing: '0.03em' }}>
            {w.name}
          </h3>
          <span style={{ fontSize: 11, color: 'rgba(245,245,247,0.35)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{w.type}</span>
        </div>
        <span
          style={{
            background: `${rarityColor}22`,
            border: `1px solid ${rarityColor}`,
            color: rarityColor,
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: '0.1em',
            padding: '4px 10px',
            borderRadius: 6,
            textTransform: 'uppercase',
          }}
        >
          {w.rarity}
        </span>
      </div>
      <StatBar label="Dano" value={w.damage} color="#FF2E93" />
      <StatBar label="Alcance" value={w.range} color="#FF7A18" />
      <StatBar label="Precisão" value={w.accuracy} color="#00C2FF" />
    </div>
  )
}

function PlaceholderGrid({ count, label }: { count: number; label: string }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          style={{
            background: '#121218',
            borderRadius: 14,
            padding: '24px',
            border: '1px dashed rgba(255,255,255,0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 120,
            color: 'rgba(245,245,247,0.2)',
            fontSize: 13,
          }}
        >
          {label} #{i + 1}
        </div>
      ))}
    </div>
  )
}

export default function DatabaseSection() {
  const [activeTab, setActiveTab] = useState<Tab>('vehicles')

  return (
    <section
      id="database"
      style={{
        background: '#0a0a10',
        padding: '100px 32px',
        borderTop: '1px solid rgba(255,255,255,0.04)',
      }}
    >
      <div style={{ maxWidth: 1440, margin: '0 auto' }}>
        <div style={{ marginBottom: 48 }}>
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', color: '#8B5CF6', textTransform: 'uppercase', marginBottom: 8 }}>
            Enciclopédia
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
            BANCO DE DADOS
          </h2>
        </div>

        {/* Tabs */}
        <div
          style={{
            display: 'flex',
            gap: 4,
            marginBottom: 36,
            background: 'rgba(255,255,255,0.03)',
            padding: 4,
            borderRadius: 12,
            width: 'fit-content',
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.key
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                style={{
                  background: active ? '#FF2E93' : 'transparent',
                  border: 'none',
                  borderRadius: 9,
                  padding: '9px 20px',
                  color: active ? '#fff' : 'rgba(245,245,247,0.45)',
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  letterSpacing: '0.05em',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                  boxShadow: active ? '0 0 20px rgba(255,46,147,0.4)' : 'none',
                  whiteSpace: 'nowrap',
                }}
              >
                {tab.icon} {tab.label}
              </button>
            )
          })}
        </div>

        {/* Content */}
        {activeTab === 'vehicles' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {VEHICLES.map((v) => (
              <VehicleCard key={v.id} v={v} />
            ))}
          </div>
        )}
        {activeTab === 'weapons' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {WEAPONS.map((w) => (
              <WeaponCard key={w.id} w={w} />
            ))}
          </div>
        )}
        {activeTab === 'characters' && <PlaceholderGrid count={4} label="Personagem" />}
        {activeTab === 'properties' && <PlaceholderGrid count={6} label="Propriedade" />}
        {activeTab === 'missions' && <PlaceholderGrid count={6} label="Missão" />}
      </div>
    </section>
  )
}
