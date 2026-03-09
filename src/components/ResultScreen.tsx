import { CONFIG } from '../data/constants'
import type { DimensionKey } from '../data/constants'
import type { Profile } from '../data/profiles'
import type { Badge } from '../data/scenes'
import RadarChart from './RadarChart'

type Props = {
  profile: Profile
  scores: Record<DimensionKey, number>
  badges: Badge[]
  userName: string | null
  onReset: () => void
}

export default function ResultScreen({ profile, scores, badges, userName, onReset }: Props) {
  const masterDetails = [
    '📅 10 giornate in 9 settimane — 80 ore di laboratori pratici',
    '🖥️ Online con trainer live — da qualsiasi dispositivo',
    '📜 Certificazione UNI 11814 con CEPAS (Bureau Veritas)',
    '🏛️ Iscrizione registro ACCREDIA',
    `👥 Max ${CONFIG.maxStudents} corsisti per edizione`,
    '🤝 Partner: Smarter, Lean Six Sigma Company, Innovation Lab',
  ]

  return (
    <div
      className="max-w-[640px] mx-auto px-6 py-8"
      style={{ animation: 'fadeInUp 400ms ease-out forwards' }}
    >
      {/* ─── Header ─── */}
      <div className="text-center mb-6">
        <div style={{ fontSize: '48px', marginBottom: '16px' }} aria-hidden="true">
          {profile.emoji}
        </div>
        {userName && (
          <p style={{ color: '#6B7280', fontSize: '14px', marginBottom: '4px' }}>
            Ciao, {userName}!
          </p>
        )}
        <h1
          style={{
            fontFamily: 'Georgia, serif',
            fontSize: '26px',
            fontWeight: '700',
            color: '#1A1A1A',
            marginBottom: '12px',
            lineHeight: '1.3',
          }}
        >
          {profile.title}
        </h1>
        <p style={{ color: '#6B7280', lineHeight: '1.65', fontSize: '16px' }}>
          {profile.description}
        </p>
      </div>

      {/* ─── Radar Chart ─── */}
      <div className="mb-6">
        <RadarChart scores={scores} />
      </div>

      {/* ─── Stars ─── */}
      <div className="text-center mb-6">
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '6px',
            marginBottom: '6px',
          }}
          aria-label={`Maturità Innovation Manager: ${profile.stars} su 5 stelle`}
        >
          {Array.from({ length: 5 }, (_, i) => (
            <span
              key={i}
              style={{
                fontSize: '24px',
                color: i < profile.stars ? '#D4A853' : '#E5E7EB',
              }}
              aria-hidden="true"
            >
              ★
            </span>
          ))}
        </div>
        <p style={{ color: '#6B7280', fontSize: '14px', fontWeight: '500' }}>
          Maturità Innovation Manager: {profile.stars}/5
        </p>
      </div>

      {/* ─── Gap box ─── */}
      <div
        className="mb-4"
        style={{
          border: '1px solid #D4A853',
          backgroundColor: '#FEF9E7',
          borderRadius: '10px',
          padding: '16px',
        }}
      >
        <p
          style={{
            fontWeight: '600',
            fontSize: '14px',
            color: '#1A1A1A',
            marginBottom: '6px',
          }}
        >
          ⚠️ Il tuo gap critico
        </p>
        <p style={{ fontSize: '14px', color: '#1A1A1A', lineHeight: '1.65' }}>
          {profile.gap}
        </p>
      </div>

      {/* ─── Insight ─── */}
      <div
        className="mb-6"
        style={{
          backgroundColor: 'white',
          border: '1px solid #E5E7EB',
          borderRadius: '12px',
          padding: '16px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
        }}
      >
        <p style={{ fontSize: '14px', color: '#374151', lineHeight: '1.65' }}>
          💡 {profile.insight}
        </p>
      </div>

      {/* ─── Badges ─── */}
      {badges.length > 0 && (
        <div className="mb-6">
          <h3
            style={{
              fontSize: '11px',
              fontWeight: '700',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#6B7280',
              marginBottom: '10px',
            }}
          >
            Scenari affrontati
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {badges.map((badge, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  padding: '12px',
                  backgroundColor: 'white',
                  border: '1px solid #E5E7EB',
                  borderRadius: '10px',
                }}
              >
                <span style={{ fontSize: '18px', flexShrink: 0 }} aria-hidden="true">
                  {badge.emoji}
                </span>
                <div>
                  <span
                    style={{
                      fontSize: '13px',
                      fontWeight: '700',
                      color: '#1A1A1A',
                    }}
                  >
                    {badge.title}
                  </span>
                  <span
                    style={{ fontSize: '13px', color: '#6B7280', marginLeft: '8px' }}
                  >
                    — {badge.concept}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─── Social proof ─── */}
      <div
        className="mb-6"
        style={{
          backgroundColor: '#F3F4F6',
          borderRadius: '10px',
          padding: '16px',
        }}
      >
        <p style={{ fontSize: '14px', color: '#374151', lineHeight: '1.65' }}>
          {CONFIG.socialProofText}
        </p>
      </div>

      {/* ─── Master IMP info box ─── */}
      <div
        className="mb-6"
        style={{
          backgroundColor: 'white',
          border: '1px solid #1B2A4A',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
        }}
      >
        <h3
          style={{
            fontFamily: 'Georgia, serif',
            fontSize: '18px',
            fontWeight: '700',
            color: '#1A1A1A',
            marginBottom: '16px',
          }}
        >
          Master Innovation Manager Professional™
        </h3>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {masterDetails.map((item, i) => (
            <li
              key={i}
              style={{ fontSize: '14px', color: '#374151', lineHeight: '1.5' }}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* ─── CTA button ─── */}
      <div className="mb-4">
        <a
          href={CONFIG.ctaUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${profile.ctaText} — apre in una nuova finestra`}
          style={{
            display: 'block',
            width: '100%',
            padding: '16px 24px',
            borderRadius: '10px',
            backgroundColor: '#1B2A4A',
            color: 'white',
            fontFamily: "'Inter', system-ui, sans-serif",
            fontWeight: '600',
            fontSize: '16px',
            textAlign: 'center',
            textDecoration: 'none',
            transition: 'opacity 200ms, box-shadow 200ms',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = '0.92'
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(27,42,74,0.25)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = '1'
            e.currentTarget.style.boxShadow = 'none'
          }}
        >
          {profile.ctaText}
        </a>
        <p
          style={{
            textAlign: 'center',
            fontSize: '13px',
            color: '#6B7280',
            marginTop: '8px',
          }}
        >
          Prossima edizione: {CONFIG.nextEditionDate} · Posti limitati a {CONFIG.maxStudents}
        </p>
      </div>

      {/* ─── Reset button ─── */}
      <div className="mb-8">
        <button
          onClick={onReset}
          aria-label="Ricomincia l'assessment dall'inizio"
          style={{
            width: '100%',
            padding: '12px 24px',
            borderRadius: '10px',
            backgroundColor: 'transparent',
            color: '#1B2A4A',
            border: '1.5px solid #1B2A4A',
            fontFamily: "'Inter', system-ui, sans-serif",
            fontWeight: '600',
            fontSize: '15px',
            cursor: 'pointer',
            transition: 'background-color 200ms',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#F0F3F8'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent'
          }}
        >
          Ricomincia l'assessment
        </button>
      </div>

      {/* ─── Footer ─── */}
      <footer style={{ textAlign: 'center', paddingBottom: '32px' }}>
        <p style={{ fontSize: '12px', color: '#9CA3AF' }}>
          Assessment basato su UNI 11814 · 13 edizioni · 450+ professionisti · Smarter Srl
        </p>
      </footer>
    </div>
  )
}
