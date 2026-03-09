import { CONFIG } from './constants'
import type { DimensionKey } from './constants'

export type Profile = {
  id: string
  emoji: string
  title: string
  description: string
  gap: string
  insight: string
  ctaText: string
  stars: number
}

const PROFILES: Record<string, Profile> = {
  process_optimizer: {
    id: 'process_optimizer',
    emoji: '🔄',
    title: 'Il Process Optimizer',
    description:
      "Sei forte su framework e struttura. Ma il mercato 2026 chiede di più: AI nei processi, change leadership, capacità di navigare l'incertezza.",
    gap: "AI & Digital Readiness — Le aziende cercano Innovation Manager che integrino AI nei processi. La tua competenza è eccellente, ma senza upgrade digitale il profilo è incompleto.",
    insight:
      "Il Master IMP dedica 3 moduli su 10 a AI, Big Data e tecnologie digitali applicate all'innovazione — esattamente il gap che il tuo profilo mostra.",
    ctaText: 'Scopri il programma completo del Master IMP →',
    stars: 3,
  },

  stratega_visionario: {
    id: 'stratega_visionario',
    emoji: '🧭',
    title: 'Lo Stratega Visionario',
    description:
      "Vedi il quadro d'insieme. Ma tra visione ed esecuzione c'è un canyon senza toolkit operativi e governance.",
    gap: 'Toolkit & Governance — I decisori comprano risultati misurabili. Design Thinking, Agile, ISO 56002 trasformano la strategia in sistema.',
    insight:
      'Il Master IMP parte proprio dal tuo punto debole: 80 ore di laboratori pratici su Design Thinking, Agile PM, Business Model Canvas e governance ISO 56002.',
    ctaText: 'Scopri il programma completo del Master IMP →',
    stars: 3,
  },

  change_agent: {
    id: 'change_agent',
    emoji: '🤝',
    title: 'Il Change Agent',
    description:
      'Le persone ti seguono. Skill rara. Ma rischi di restare il facilitatore senza credibilità strategica per il tavolo decisionale.',
    gap: 'Visione Strategica & AI — Per i tavoli che contano serve la lingua del board: ISO 56002, orizzonti di innovazione, AI governance.',
    insight:
      'Il Master IMP integra Leadership, Strategia e AI in un percorso unico — e la certificazione UNI 11814 ti dà la credibilità che trasforma il facilitatore in figura di regia.',
    ctaText: 'Scopri il programma completo del Master IMP →',
    stars: 3,
  },

  innovation_leader: {
    id: 'innovation_leader',
    emoji: '🚀',
    title: "L'Innovation Leader",
    description:
      'Profilo equilibrato: visione, metodo, leadership, tech, governance. La sfida non è colmare gap — è rendere tutto questo riconoscibile.',
    gap: 'Nessuno. Ma senza la certificazione UNI 11814 e una rete di Innovation Manager certificati, il tuo valore resta implicito.',
    insight:
      'Il Master IMP non ti insegna — ti certifica. Esame CEPAS, iscrizione al registro ACCREDIA, e accesso a un network selezionato di 450+ Innovation Manager.',
    ctaText: 'Scopri il programma completo del Master IMP →',
    stars: 5,
  },
}

export function getProfile(scores: Record<DimensionKey, number>): Profile {
  const dims: DimensionKey[] = ['STRATEGY', 'CHANGE', 'TOOLKIT', 'DIGITAL', 'GOVERNANCE']

  const percentages: Record<DimensionKey, number> = {
    STRATEGY: 0,
    CHANGE: 0,
    TOOLKIT: 0,
    DIGITAL: 0,
    GOVERNANCE: 0,
  }

  for (const dim of dims) {
    percentages[dim] = (scores[dim] / CONFIG.maxScores[dim]) * 100
  }

  // Rule 1: no dimension below 40% → innovation_leader
  const allAbove40 = dims.every((dim) => percentages[dim] >= 40)
  if (allAbove40) return PROFILES.innovation_leader

  // Find the dimension with the lowest percentage
  let minDim: DimensionKey = dims[0]
  let minPct = percentages[dims[0]]
  for (const dim of dims) {
    if (percentages[dim] < minPct) {
      minPct = percentages[dim]
      minDim = dim
    }
  }

  // Sort dimensions by percentage descending to find top 2
  const sortedDims = [...dims].sort((a, b) => percentages[b] - percentages[a])
  const top2 = sortedDims.slice(0, 2)

  // Rule 2: min % on DIGITAL → process_optimizer
  if (minDim === 'DIGITAL') return PROFILES.process_optimizer

  // Rule 3: min % on TOOLKIT or GOVERNANCE → stratega_visionario
  if (minDim === 'TOOLKIT' || minDim === 'GOVERNANCE') return PROFILES.stratega_visionario

  // Rule 4: min % on STRATEGY and CHANGE is in top 2 → change_agent
  if (minDim === 'STRATEGY' && top2.includes('CHANGE')) return PROFILES.change_agent

  // Fallback
  return PROFILES.process_optimizer
}
