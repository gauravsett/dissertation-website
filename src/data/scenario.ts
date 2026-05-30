// The scenario under analysis: which threat actor and which threat vector. The
// two are chosen independently and set the framing for the matrix below.

import type { ThreatActor, ThreatVector } from '../types'

export const THREAT_ACTORS: ThreatActor[] = [
  {
    id: 'rival',
    name: 'Rival',
    analogs: 'China, Russia',
    description:
      'A peer nation-state adversary with advanced AI, nuclear, conventional, and intelligence capabilities and high operational capacity.',
  },
  {
    id: 'rogue',
    name: 'Rogue',
    analogs: 'Iran, North Korea',
    description:
      'A regional nation-state with limited AI, nuclear, conventional, and intelligence capabilities and medium operational capacity.',
  },
  {
    id: 'radical',
    name: 'Radical',
    analogs: 'Al-Qaeda, ISIS',
    description:
      'A non-state, ideologically motivated actor with no nuclear, military, or intelligence capabilities and low operational capacity.',
  },
]

export const THREAT_VECTORS: ThreatVector[] = [
  {
    id: 'ai-capabilities',
    name: 'AI capabilities',
    description:
      'Use of frontier AI capabilities to uplift operational capacity for an attack to cause large-scale harm. This is the resource acquired for a cyber or biological attack.',
  },
  {
    id: 'cyber',
    name: 'Cyber attack',
    description:
      'Use of frontier AI to cause large-scale harm through a cyber attack.',
  },
  {
    id: 'biological',
    name: 'Biological attack',
    description:
      'Use of frontier AI to cause large-scale harm through a biological attack.',
  },
]
