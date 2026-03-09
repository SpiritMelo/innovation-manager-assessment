import { useState, useEffect } from 'react'
import type { Scene, ScoreDeltas } from '../data/scenes'
import type { PathType, DimensionKey } from '../data/constants'

type Props = {
  scene: Scene
  selectedPath: PathType
  onChoice: (
    sceneId: string,
    choiceId: string,
    scoreDeltas: ScoreDeltas,
    nextScene: string
  ) => void
}

export default function SceneCard({ scene, selectedPath, onChoice }: Props) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(false)
    const timer = setTimeout(() => setVisible(true), 50)
    return () => clearTimeout(timer)
  }, [scene.id])

  const narrativeText = scene.text ? scene.text[selectedPath] : ''

  const baseTransition = 'opacity 400ms ease-out, transform 400ms ease-out'

  return (
    <div className="max-w-[640px] mx-auto px-6 py-8">
      {/* Badge */}
      {scene.badge && (
        <div
          className="mb-4 flex flex-wrap items-center gap-2"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(12px)',
            transition: baseTransition,
          }}
        >
          <span className="text-lg" aria-hidden="true">{scene.badge.emoji}</span>
          <span
            className="text-xs font-bold tracking-wider uppercase"
            style={{ color: '#6B7280' }}
          >
            {scene.badge.title}
          </span>
          <span className="text-xs" style={{ color: '#9CA3AF' }}>
            — {scene.badge.concept}
          </span>
        </div>
      )}

      {/* Narrative card */}
      <div
        className="mb-6 p-5 rounded-[12px] border"
        style={{
          backgroundColor: 'white',
          borderColor: '#E5E7EB',
          boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(12px)',
          transition: 'opacity 400ms ease-out 80ms, transform 400ms ease-out 80ms',
        }}
      >
        <p
          style={{
            fontSize: '18px',
            lineHeight: '1.75',
            color: '#1A1A1A',
            fontFamily: "'Inter', system-ui, sans-serif",
          }}
        >
          {narrativeText}
        </p>
      </div>

      {/* Choices */}
      <div className="flex flex-col gap-3">
        {scene.choices?.map((choice, index) => (
          <button
            key={choice.id}
            aria-label={choice.text}
            onClick={() =>
              onChoice(scene.id, choice.id, choice.scoreDeltas, choice.nextScene)
            }
            className="w-full text-left rounded-[10px] border transition-all duration-200"
            style={{
              backgroundColor: 'white',
              borderColor: '#E5E7EB',
              padding: '16px 24px',
              maxWidth: '480px',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(12px)',
              transition: `opacity 400ms ease-out ${180 + index * 150}ms, transform 400ms ease-out ${180 + index * 150}ms`,
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget
              el.style.borderColor = '#1B2A4A'
              el.style.boxShadow = '0 4px 12px rgba(27,42,74,0.12)'
              el.style.transform = 'scale(1.01)'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget
              el.style.borderColor = '#E5E7EB'
              el.style.boxShadow = 'none'
              el.style.transform = visible ? 'translateY(0)' : 'translateY(12px)'
            }}
          >
            <span
              style={{
                fontSize: '15px',
                lineHeight: '1.5',
                color: '#1A1A1A',
                fontFamily: "'Inter', system-ui, sans-serif",
              }}
            >
              {choice.text}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
