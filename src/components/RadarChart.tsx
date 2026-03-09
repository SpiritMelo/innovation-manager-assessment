import { useEffect, useState } from 'react'
import { CONFIG } from '../data/constants'
import type { DimensionKey } from '../data/constants'

type Props = {
  scores: Record<DimensionKey, number>
}

const DIMENSIONS: DimensionKey[] = ['STRATEGY', 'CHANGE', 'TOOLKIT', 'DIGITAL', 'GOVERNANCE']

const LABELS: Record<DimensionKey, string> = {
  STRATEGY: 'Strategia',
  CHANGE: 'Change Mgmt',
  TOOLKIT: 'Toolkit',
  DIGITAL: 'Digital',
  GOVERNANCE: 'Governance',
}

const CX = 200
const CY = 200
const RADIUS = 150
const LABEL_OFFSET = 28

function getAngle(index: number): number {
  // Start from top (-π/2), clockwise
  return -Math.PI / 2 + (index * 2 * Math.PI) / 5
}

function polarToCartesian(r: number, angle: number) {
  return {
    x: CX + r * Math.cos(angle),
    y: CY + r * Math.sin(angle),
  }
}

function polygonPath(points: Array<{ x: number; y: number }>): string {
  return (
    points
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
      .join(' ') + ' Z'
  )
}

function buildPoints(
  values: Record<DimensionKey, number>,
  maxValues: Record<DimensionKey, number>
): Array<{ x: number; y: number }> {
  return DIMENSIONS.map((dim, i) => {
    const pct = Math.min(values[dim] / maxValues[dim], 1)
    return polarToCartesian(pct * RADIUS, getAngle(i))
  })
}

function buildGridPolygon(fraction: number): Array<{ x: number; y: number }> {
  return DIMENSIONS.map((_, i) => polarToCartesian(RADIUS * fraction, getAngle(i)))
}

function ptStr(points: Array<{ x: number; y: number }>): string {
  return points.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ')
}

const DASH_MAX = 2200

export default function RadarChart({ scores }: Props) {
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 120)
    return () => clearTimeout(timer)
  }, [])

  const userPoints = buildPoints(scores, CONFIG.maxScores)
  const benchmarkPoints = buildPoints(CONFIG.benchmark, CONFIG.maxScores)

  return (
    <div className="w-full" style={{ maxWidth: '400px', margin: '0 auto' }}>
      <svg
        viewBox="0 0 400 400"
        className="w-full"
        aria-label="Radar chart delle tue competenze da Innovation Manager"
        role="img"
      >
        {/* Grid polygons at 33%, 66%, 100% */}
        {[1 / 3, 2 / 3, 1].map((frac, gi) => (
          <polygon
            key={gi}
            points={ptStr(buildGridPolygon(frac))}
            fill="none"
            stroke="#E5E7EB"
            strokeWidth="1"
          />
        ))}

        {/* Axes from center to each vertex */}
        {DIMENSIONS.map((_, i) => {
          const outer = polarToCartesian(RADIUS, getAngle(i))
          return (
            <line
              key={i}
              x1={CX}
              y1={CY}
              x2={outer.x.toFixed(2)}
              y2={outer.y.toFixed(2)}
              stroke="#E5E7EB"
              strokeWidth="1"
            />
          )
        })}

        {/* Benchmark area */}
        <path
          d={polygonPath(benchmarkPoints)}
          fill="#D4A853"
          fillOpacity="0.10"
          stroke="#D4A853"
          strokeWidth="2"
          strokeDasharray="6 4"
          strokeDashoffset={animated ? 0 : DASH_MAX}
          style={{ transition: 'stroke-dashoffset 1500ms ease-out' }}
        />

        {/* User area */}
        <path
          d={polygonPath(userPoints)}
          fill="#1B2A4A"
          fillOpacity="0.25"
          stroke="#1B2A4A"
          strokeWidth="2"
          strokeDasharray={`${DASH_MAX}`}
          strokeDashoffset={animated ? 0 : DASH_MAX}
          style={{ transition: 'stroke-dashoffset 1500ms ease-out' }}
        />

        {/* User vertex dots */}
        {userPoints.map((p, i) => (
          <circle
            key={i}
            cx={p.x.toFixed(2)}
            cy={p.y.toFixed(2)}
            r="4"
            fill="#1B2A4A"
            style={{
              opacity: animated ? 1 : 0,
              transition: `opacity 300ms ease-out ${900 + i * 80}ms`,
            }}
          />
        ))}

        {/* Axis labels */}
        {DIMENSIONS.map((dim, i) => {
          const angle = getAngle(i)
          const lp = polarToCartesian(RADIUS + LABEL_OFFSET, angle)
          let textAnchor: 'start' | 'middle' | 'end' = 'middle'
          if (lp.x < CX - 15) textAnchor = 'end'
          else if (lp.x > CX + 15) textAnchor = 'start'

          // Vertical nudge for top/bottom labels
          let dy = '0'
          if (lp.y < CY - 60) dy = '-4'
          if (lp.y > CY + 60) dy = '4'

          return (
            <text
              key={dim}
              x={lp.x.toFixed(2)}
              y={lp.y.toFixed(2)}
              dy={dy}
              textAnchor={textAnchor}
              dominantBaseline="middle"
              fontSize="11"
              fontWeight="600"
              fill="#1A1A1A"
              fontFamily="Inter, system-ui, sans-serif"
            >
              {LABELS[dim]}
            </text>
          )
        })}
      </svg>

      {/* Legend */}
      <div
        className="flex items-center justify-center gap-6 mt-2"
        style={{ flexWrap: 'wrap' }}
      >
        <div className="flex items-center gap-2">
          <div
            style={{
              width: '28px',
              height: '3px',
              backgroundColor: '#1B2A4A',
              borderRadius: '2px',
            }}
          />
          <span style={{ fontSize: '11px', color: '#6B7280' }}>Il tuo profilo</span>
        </div>
        <div className="flex items-center gap-2">
          <svg width="28" height="3" aria-hidden="true">
            <line
              x1="0"
              y1="1.5"
              x2="28"
              y2="1.5"
              stroke="#D4A853"
              strokeWidth="2.5"
              strokeDasharray="6 4"
            />
          </svg>
          <span style={{ fontSize: '11px', color: '#6B7280' }}>
            Media Innovation Manager certificati
          </span>
        </div>
      </div>
    </div>
  )
}
