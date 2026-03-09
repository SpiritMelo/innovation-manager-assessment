export type DimensionKey = 'STRATEGY' | 'CHANGE' | 'TOOLKIT' | 'DIGITAL' | 'GOVERNANCE'
export type PathType = 'internal' | 'consultant'

export const CONFIG = {
  ctaUrl: 'https://www.smarterandsmarter.com/corsi/master-innovation-manager/',
  leadGate: true,
  webhookUrl: '',
  nextEditionDate: '27 marzo 2026',
  maxStudents: 10,
  socialProofText:
    '13 edizioni. 450+ professionisti formati. Il Master IMP è il percorso più completo in Italia per diventare Innovation Manager certificato UNI 11814.',
  benchmark: { STRATEGY: 8, CHANGE: 7, TOOLKIT: 8, DIGITAL: 7, GOVERNANCE: 8 } as Record<DimensionKey, number>,
  maxScores: { STRATEGY: 8, CHANGE: 14, TOOLKIT: 11, DIGITAL: 6, GOVERNANCE: 10 } as Record<DimensionKey, number>,
}
