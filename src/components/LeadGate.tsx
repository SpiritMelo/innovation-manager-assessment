import { useState } from 'react'

type Props = {
  onSubmit: (email: string, name: string) => Promise<void>
}

export default function LeadGate({ onSubmit }: Props) {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) {
      setError('Inserisci la tua email per continuare.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Inserisci un indirizzo email valido.')
      return
    }
    setError('')
    setLoading(true)
    await onSubmit(email.trim(), name.trim())
    setLoading(false)
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    maxWidth: '400px',
    padding: '12px 16px',
    borderRadius: '10px',
    border: '1px solid #E5E7EB',
    backgroundColor: 'white',
    color: '#1A1A1A',
    fontSize: '16px',
    fontFamily: "'Inter', system-ui, sans-serif",
    outline: 'none',
    transition: 'border-color 200ms',
  }

  return (
    <div className="max-w-[640px] mx-auto px-6 py-12">
      <div
        style={{
          animation: 'fadeInUp 400ms ease-out forwards',
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: '48px', marginBottom: '24px' }} aria-hidden="true">
          📊
        </div>
        <h2
          style={{
            fontFamily: 'Georgia, serif',
            fontSize: '26px',
            fontWeight: '700',
            color: '#1A1A1A',
            marginBottom: '12px',
            lineHeight: '1.3',
          }}
        >
          Il tuo profilo è pronto
        </h2>
        <p style={{ color: '#6B7280', marginBottom: '32px', lineHeight: '1.6' }}>
          Inserisci la tua email per il risultato completo con radar chart e suggerimenti.
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            alignItems: 'center',
          }}
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="La tua email professionale"
            aria-label="La tua email professionale"
            style={inputStyle}
            onFocus={(e) => (e.currentTarget.style.borderColor = '#1B2A4A')}
            onBlur={(e) => (e.currentTarget.style.borderColor = '#E5E7EB')}
          />
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Il tuo nome (opzionale)"
            aria-label="Il tuo nome (opzionale)"
            style={inputStyle}
            onFocus={(e) => (e.currentTarget.style.borderColor = '#1B2A4A')}
            onBlur={(e) => (e.currentTarget.style.borderColor = '#E5E7EB')}
          />

          {error && (
            <p
              role="alert"
              style={{ color: '#DC2626', fontSize: '14px', margin: '0' }}
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            aria-label="Mostra il mio profilo Innovation Manager"
            style={{
              width: '100%',
              maxWidth: '400px',
              padding: '16px 24px',
              borderRadius: '10px',
              backgroundColor: loading ? '#4B6087' : '#1B2A4A',
              color: 'white',
              fontFamily: "'Inter', system-ui, sans-serif",
              fontWeight: '600',
              fontSize: '16px',
              border: 'none',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'opacity 200ms, box-shadow 200ms',
            }}
            onMouseEnter={(e) => {
              if (!loading) e.currentTarget.style.boxShadow = '0 4px 12px rgba(27,42,74,0.25)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            {loading ? 'Caricamento...' : 'Mostra il mio profilo →'}
          </button>
        </form>

        <p style={{ color: '#9CA3AF', fontSize: '12px', marginTop: '16px' }}>
          Zero spam. Solo il tuo risultato.
        </p>
      </div>
    </div>
  )
}
