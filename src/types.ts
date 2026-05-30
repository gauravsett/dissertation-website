// Domain model for the attack/defense chain matrix.
//
// The page crosses one *attack chain* (horizontal stages) with several
// *defense strategies* (vertical cards). A strategy can break more than one
// attack stage, so it carries content per stage in `stages`; the keys of that
// map are the stages it breaks, and it is rendered as a card under each.
//
// Card content varies along three axes: the strategy, the attack stage it sits
// under (e.g. interdiction targets *resources* under Resource acquisition but
// the *developing capability* under Capability development), and the threat
// vector under analysis (selects each chain step's description).

/** The ordered stages of the attacker's chain — these are the matrix columns. */
export type AttackStageId =
  | 'resource-acquisition'
  | 'capability-development'
  | 'operational-execution'

export interface AttackStage {
  id: AttackStageId
  name: string
  /** Stage description, specialized to each threat vector under analysis. */
  descriptions: Record<ThreatVectorId, string>
}

/** The deterrence-theory strategy types; each maps to a Primer color role. */
export type StrategyType = 'interdiction' | 'denial' | 'punishment'

/** A Primer Primitives functional color role used to accent a strategy. */
export type Accent = 'accent' | 'success' | 'attention'

/** One ordered step of a strategy's own defense chain. */
export interface DefenseChainStep {
  name: string
  /**
   * Step description, specialized to each threat vector. Partial because a
   * strategy-stage is only ever displayed for the vectors whose scope includes
   * that stage, so out-of-scope vectors need no copy here.
   */
  descriptions: Partial<Record<ThreatVectorId, string>>
}

/** The threat actor under analysis (selected independently of the vector). */
export type ThreatActorId = 'rival' | 'rogue' | 'radical'

export interface ThreatActor {
  id: ThreatActorId
  name: string
  /** Real-world analogs, shown alongside the name. */
  analogs: string
  description: string
}

/** The threat vector under analysis (selected independently of the actor). */
export type ThreatVectorId = 'cyber' | 'biological' | 'ai-capabilities'

export interface ThreatVector {
  id: ThreatVectorId
  name: string
  description: string
}

/** A strategy's content under one attack stage. */
export interface StrategyStageContent {
  /** What the strategy aims to do at this stage (stage-specific). */
  summary: string
  /** Ordered defense-chain steps shown when the card is expanded. */
  chain: DefenseChainStep[]
}

export interface DefenseStrategy {
  id: StrategyType
  name: string
  /** Primer color role driving the card's accent (left border / label). */
  accent: Accent
  /**
   * Content per attack stage this strategy breaks. The keys determine which
   * columns the strategy appears under.
   */
  stages: Partial<Record<AttackStageId, StrategyStageContent>>
}
