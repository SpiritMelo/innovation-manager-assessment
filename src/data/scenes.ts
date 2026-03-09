import type { DimensionKey } from './constants'

export type ScoreDeltas = Partial<Record<DimensionKey, number>>

export type Choice = {
  id: string
  text: string
  scoreDeltas: ScoreDeltas
  nextScene: string
}

export type Badge = {
  emoji: string
  title: string
  concept: string
}

export type Scene = {
  id: string
  progress: number
  badge?: Badge
  text?: { internal: string; consultant: string }
  choices?: Choice[]
}

export const SCENES: Record<string, Scene> = {
  intro: {
    id: 'intro',
    progress: 0,
  },

  context_select: {
    id: 'context_select',
    progress: 8,
  },

  scene_1: {
    id: 'scene_1',
    progress: 20,
    badge: {
      emoji: '🔬',
      title: 'DIAGNOSI',
      concept: 'Il primo errore è partire dalla soluzione',
    },
    text: {
      internal:
        "Il CEO della tua azienda ti convoca. Sul tavolo ha tre documenti: un report che mostra un calo del 15% nelle vendite del prodotto di punta, un'analisi dei competitor che hanno lanciato soluzioni digitali, e un documento interno con 40 idee del team mai realizzate. Ti dice: 'Ho deciso di creare una funzione innovazione permanente. Da dove partiamo?'",
      consultant:
        "Un nuovo cliente ti convoca. Sul tavolo ha tre documenti: un report che mostra un calo del 15% nelle vendite, un'analisi dei competitor digitali, e 40 idee interne mai realizzate. Ti dice: 'Vogliamo strutturarci sull'innovazione in modo permanente. Da dove partiamo?'",
    },
    choices: [
      {
        id: 'a',
        text: 'Parto dall\'analisi di mercato. Devo capire il contesto competitivo.',
        scoreDeltas: { STRATEGY: 3, GOVERNANCE: 1 },
        nextScene: 'scene_2',
      },
      {
        id: 'b',
        text: 'Parto dalle idee interne. Il valore va tirato fuori con metodo.',
        scoreDeltas: { TOOLKIT: 3, CHANGE: 1 },
        nextScene: 'scene_2',
      },
      {
        id: 'c',
        text: 'Prima parlo con le persone. Non si innova da una scrivania.',
        scoreDeltas: { CHANGE: 3, STRATEGY: 1 },
        nextScene: 'scene_2',
      },
    ],
  },

  scene_2: {
    id: 'scene_2',
    progress: 35,
    badge: {
      emoji: '🤝',
      title: 'SISTEMA',
      concept: "L'innovazione non è un reparto. È un ecosistema.",
    },
    text: {
      internal:
        "Dopo una settimana scopri il vero problema: non mancano le idee, manca il coordinamento. Ogni reparto innova per conto suo. Il responsabile operations dice: 'Qui ognuno tira per sé.' Tutti guardano te.",
      consultant:
        "Dopo una settimana di assessment scopri il vero problema: manca il coordinamento. Ogni reparto innova per conto suo. Il responsabile operations dice: 'Qui ognuno tira per sé.' Il CEO si gira verso di te.",
    },
    choices: [
      {
        id: 'a',
        text: 'Comitato innovazione cross-funzionale: governance chiara, KPI condivisi.',
        scoreDeltas: { GOVERNANCE: 3, CHANGE: 2 },
        nextScene: 'scene_3',
      },
      {
        id: 'b',
        text: 'Identifico i champion informali nei reparti come alleati.',
        scoreDeltas: { CHANGE: 3, TOOLKIT: 1 },
        nextScene: 'scene_3',
      },
      {
        id: 'c',
        text: 'Value Stream Mapping per rendere visibili le inefficienze.',
        scoreDeltas: { TOOLKIT: 3, GOVERNANCE: 1 },
        nextScene: 'scene_3',
      },
    ],
  },

  scene_3: {
    id: 'scene_3',
    progress: 50,
    badge: {
      emoji: '🤖',
      title: 'AI & INNOVAZIONE',
      concept: 'La tecnologia è un acceleratore, non un punto di partenza',
    },
    text: {
      internal:
        'Il CTO propone il 40% del budget su AI predittiva per la supply chain. CEO entusiasta. CFO vuole numeri. Team spaesato. Tutti aspettano te.',
      consultant:
        'Il CTO del cliente propone il 40% del budget su AI per la supply chain. CEO entusiasta. CFO vuole numeri. Ti chiedono un parere.',
    },
    choices: [
      {
        id: 'a',
        text: 'Definiamo il problema: quale processo? Costo inefficienza? Come misurare il successo?',
        scoreDeltas: { GOVERNANCE: 3, DIGITAL: 2 },
        nextScene: 'scene_4',
      },
      {
        id: 'b',
        text: 'Pilota a basso rischio: 1 processo, 8 settimane, KPI chiari.',
        scoreDeltas: { DIGITAL: 3, TOOLKIT: 2, GOVERNANCE: 1 },
        nextScene: 'scene_4',
      },
      {
        id: 'c',
        text: "L'AI può aspettare. Prima sistematizziamo i processi base.",
        scoreDeltas: { TOOLKIT: 2, CHANGE: 1 },
        nextScene: 'scene_4',
      },
    ],
  },

  scene_4: {
    id: 'scene_4',
    progress: 70,
    badge: {
      emoji: '🔥',
      title: 'RESISTENZA',
      concept: 'Non è il nemico. È informazione.',
    },
    text: {
      internal:
        "Il responsabile vendite — 20 anni in azienda — dice al board: 'Questi cambiamenti non servono. Vendiamo bene da 20 anni.' Silenzio. Tutti guardano te.",
      consultant:
        "Il responsabile vendite — 20 anni in azienda — dice al board: 'Questi cambiamenti non servono. Vendiamo bene da 20 anni.' Il CEO guarda te.",
    },
    choices: [
      {
        id: 'a',
        text: 'Rispondo con dati: calo 15%, meglio agire ora che tra 2 anni.',
        scoreDeltas: { CHANGE: 2, STRATEGY: 2 },
        nextScene: 'scene_5',
      },
      {
        id: 'b',
        text: 'Non lo contraddico in pubblico. One-to-one dopo, lo coinvolgo come co-owner.',
        scoreDeltas: { CHANGE: 4 },
        nextScene: 'scene_5',
      },
      {
        id: 'c',
        text: 'Porto 3 casi di aziende simili che hanno perso quote in 18 mesi.',
        scoreDeltas: { STRATEGY: 3, TOOLKIT: 1 },
        nextScene: 'scene_5',
      },
    ],
  },

  scene_5: {
    id: 'scene_5',
    progress: 85,
    badge: {
      emoji: '🛤️',
      title: 'PRIMA FUNZIONA, POI SCALA',
      concept: 'Meglio imperfetto e vero che perfetto e teorico',
    },
    text: {
      internal: 'Fine primo mese. Board straordinario. 15 minuti per presentare. Cosa metti sul tavolo?',
      consultant: 'Fine primo engagement. Presentazione al board. 15 minuti. Cosa presenti?',
    },
    choices: [
      {
        id: 'a',
        text: 'Roadmap 12 mesi: 3 iniziative, KPI, budget, cruscotto governance.',
        scoreDeltas: { GOVERNANCE: 3, STRATEGY: 2 },
        nextScene: 'lead_gate',
      },
      {
        id: 'b',
        text: 'Prototipo: MVP digitale + dati pilota AI. Imperfetto ma misurabile.',
        scoreDeltas: { DIGITAL: 3, TOOLKIT: 2 },
        nextScene: 'lead_gate',
      },
      {
        id: 'c',
        text: 'Il sistema: comitato operativo, champion attivati, prime decisioni.',
        scoreDeltas: { CHANGE: 3, GOVERNANCE: 2 },
        nextScene: 'lead_gate',
      },
    ],
  },
}
