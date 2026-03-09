import { useState } from 'react'
import { CONFIG } from './data/constants'
import type { DimensionKey, PathType } from './data/constants'
import { SCENES } from './data/scenes'
import type { ScoreDeltas, Badge } from './data/scenes'
import { getProfile } from './data/profiles'
import ProgressBar from './components/ProgressBar'
import SceneCard from './components/SceneCard'
import LeadGate from './components/LeadGate'
import ResultScreen from './components/ResultScreen'

type AppState = {
  currentScene: string
  selectedPath: PathType | null
  scores: Record<DimensionKey, number>
  choices: Array<{ sceneId: string; choiceId: string }>
  badges: Badge[]
  userEmail: string | null
  userName: string | null
}

const initialState: AppState = {
  currentScene: 'intro',
  selectedPath: null,
  scores: { STRATEGY: 0, CHANGE: 0, TOOLKIT: 0, DIGITAL: 0, GOVERNANCE: 0 },
  choices: [],
  badges: [],
  userEmail: null,
  userName: null,
}

// ─── Shared inline styles ────────────────────────────────────────────────────

const pageStyle: React.CSSProperties = {
  minHeight: '100vh',
  backgroundColor: '#FAFAF8',
}

const containerStyle: React.CSSProperties = {
  maxWidth: '640px',
  margin: '0 auto',
  padding: '48px 24px',
}

const h1Style: React.CSSProperties = {
  fontFamily: 'Georgia, serif',
  fontSize: '30px',
  fontWeight: '700',
  color: '#1A1A1A',
  marginBottom: '16px',
  lineHeight: '1.3',
}

const h2Style: React.CSSProperties = {
  fontFamily: 'Georgia, serif',
  fontSize: '24px',
  fontWeight: '700',
  color: '#1A1A1A',
  marginBottom: '12px',
  lineHeight: '1.3',
}

const subtitleStyle: React.CSSProperties = {
  color: '#6B7280',
  fontSize: '16px',
  lineHeight: '1.65',
  marginBottom: '16px',
}

const smallGrayStyle: React.CSSProperties = {
  color: '#6B7280',
  fontSize: '13px',
  marginBottom: '32px',
}

const navyBtnStyle: React.CSSProperties = {
  display: 'block',
  width: '100%',
  maxWidth: '480px',
  margin: '0 auto',
  padding: '16px 24px',
  borderRadius: '10px',
  backgroundColor: '#1B2A4A',
  color: 'white',
  fontFamily: "'Inter', system-ui, sans-serif",
  fontWeight: '600',
  fontSize: '16px',
  border: 'none',
  cursor: 'pointer',
  textAlign: 'center',
  transition: 'opacity 200ms, box-shadow 200ms',
}

const choiceBtnStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'flex-start',
  gap: '12px',
  width: '100%',
  maxWidth: '480px',
  padding: '16px',
  borderRadius: '10px',
  backgroundColor: 'white',
  border: '1px solid #E5E7EB',
  cursor: 'pointer',
  textAlign: 'left',
  transition: 'border-color 200ms, box-shadow 200ms, transform 200ms',
  fontFamily: "'Inter', system-ui, sans-serif",
}

// ─── App ────────────────────────────────────────────────────────────────────

export default function App() {
  const [state, setState] = useState<AppState>(initialState)

  // ── Handlers ──

  const goToContextSelect = () => {
    setState((prev) => ({ ...prev, currentScene: 'context_select' }))
  }

  const handlePathSelect = (path: PathType) => {
    setState((prev) => ({ ...prev, selectedPath: path, currentScene: 'scene_1' }))
  }

  const handleChoice = (
    sceneId: string,
    choiceId: string,
    scoreDeltas: ScoreDeltas,
    nextScene: string
  ) => {
    setState((prev) => {
      const newScores = { ...prev.scores }
      for (const [key, value] of Object.entries(scoreDeltas)) {
        newScores[key as DimensionKey] += value ?? 0
      }

      const scene = SCENES[sceneId]
      const newBadges: Badge[] = scene?.badge
        ? [...prev.badges, scene.badge]
        : prev.badges

      // If leadGate disabled, skip straight to result
      const resolved =
        nextScene === 'lead_gate' && !CONFIG.leadGate ? 'result' : nextScene

      return {
        ...prev,
        scores: newScores,
        choices: [...prev.choices, { sceneId, choiceId }],
        badges: newBadges,
        currentScene: resolved,
      }
    })
  }

  const handleLeadSubmit = async (email: string, name: string) => {
    if (CONFIG.webhookUrl) {
      try {
        await fetch(CONFIG.webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email,
            name,
            scores: state.scores,
            selectedPath: state.selectedPath,
            choices: state.choices,
          }),
        })
      } catch {
        // Silent fail — the UX should continue regardless
      }
    }
    setState((prev) => ({
      ...prev,
      userEmail: email,
      userName: name || null,
      currentScene: 'result',
    }))
  }

  const handleReset = () => {
    setState(initialState)
  }

  // ── Derived ──

  const { currentScene, selectedPath, scores, badges } = state
  const progress =
    currentScene === 'result' ? 100 : (SCENES[currentScene]?.progress ?? 0)
  const profile = getProfile(scores)

  // ── Render ──

  // ── INTRO ──
  if (currentScene === 'intro') {
    return (
      <div style={pageStyle}>
        <ProgressBar progress={0} />
        <div
          style={{ ...containerStyle, textAlign: 'center', animation: 'fadeInUp 400ms ease-out forwards' }}
        >
          <div style={{ fontSize: '48px', marginBottom: '24px' }} aria-hidden="true">
            🎯
          </div>
          <h1 style={h1Style}>Il tuo Profilo da Innovation Manager</h1>
          <p style={subtitleStyle}>
            Un assessment interattivo basato sulle competenze UNI 11814, costruito su 13
            edizioni del Master IMP e 450+ professionisti dell'innovazione.
          </p>
          <p style={{ ...smallGrayStyle, marginBottom: '32px' }}>
            5 scenari reali · 5 minuti · Il tuo profilo completo
          </p>
          <button
            style={navyBtnStyle}
            aria-label="Inizia l'assessment Innovation Manager"
            onClick={goToContextSelect}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 4px 14px rgba(27,42,74,0.25)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            Inizia l'assessment →
          </button>
          <p style={{ color: '#9CA3AF', fontSize: '12px', marginTop: '16px' }}>
            Nessun dato viene raccolto fino alla fine.
          </p>
        </div>
      </div>
    )
  }

  // ── CONTEXT SELECT ──
  if (currentScene === 'context_select') {
    return (
      <div style={pageStyle}>
        <ProgressBar progress={8} />
        <div
          style={{ ...containerStyle, animation: 'fadeInUp 400ms ease-out forwards' }}
        >
          <h2 style={h2Style}>Prima di iniziare: qual è il tuo contesto?</h2>
          <p style={{ ...subtitleStyle, marginBottom: '32px' }}>
            Le competenze valutate sono le stesse. Cambia solo l'ambientazione.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {(
              [
                {
                  path: 'internal' as PathType,
                  emoji: '🏢',
                  label: 'Lavoro in azienda',
                  sub: "Gestisco innovazione dall'interno",
                },
                {
                  path: 'consultant' as PathType,
                  emoji: '💼',
                  label: 'Sono consulente o advisor',
                  sub: "Supporto le aziende dall'esterno",
                },
              ] as const
            ).map(({ path, emoji, label, sub }) => (
              <button
                key={path}
                style={{ ...choiceBtnStyle, maxWidth: '480px' }}
                aria-label={`${label} — ${sub}`}
                onClick={() => handlePathSelect(path)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#1B2A4A'
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(27,42,74,0.12)'
                  e.currentTarget.style.transform = 'scale(1.01)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#E5E7EB'
                  e.currentTarget.style.boxShadow = 'none'
                  e.currentTarget.style.transform = 'scale(1)'
                }}
              >
                <span style={{ fontSize: '24px', flexShrink: 0 }} aria-hidden="true">
                  {emoji}
                </span>
                <div>
                  <div
                    style={{
                      fontWeight: '600',
                      fontSize: '15px',
                      color: '#1A1A1A',
                      marginBottom: '2px',
                    }}
                  >
                    {label}
                  </div>
                  <div style={{ fontSize: '13px', color: '#6B7280' }}>{sub}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // ── LEAD GATE ──
  if (currentScene === 'lead_gate') {
    return (
      <div style={pageStyle}>
        <ProgressBar progress={95} />
        <LeadGate onSubmit={handleLeadSubmit} />
      </div>
    )
  }

  // ── RESULT ──
  if (currentScene === 'result') {
    return (
      <div style={pageStyle}>
        <ProgressBar progress={100} />
        <ResultScreen
          profile={profile}
          scores={scores}
          badges={badges}
          userName={state.userName}
          onReset={handleReset}
        />
      </div>
    )
  }

  // ── NARRATIVE SCENES (scene_1 … scene_5) ──
  const scene = SCENES[currentScene]
  if (!scene) return null

  return (
    <div style={pageStyle}>
      <ProgressBar progress={scene.progress} />
      <SceneCard
        scene={scene}
        selectedPath={selectedPath ?? 'internal'}
        onChoice={handleChoice}
      />
    </div>
  )
}
