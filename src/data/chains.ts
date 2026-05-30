// All content for the matrix lives here so dissertation copy can be edited from
// one place. Titles (attack stages, strategy names, defense-chain steps) are
// fixed; the descriptions are specialized per threat vector.
//
// The matrix is a nested counter-AI model. Frontier AI is the resource acquired
// for a cyber or biological attack, so:
//   - AI capabilities vector → Resource acquisition + Capability development
//     (there is no separate "operational execution" — AI uplifts other vectors).
//   - Cyber / Biological vector → Capability development + Operational execution
//     (the resource being acquired is AI capability itself, analyzed above).

import type {
  AttackStage,
  AttackStageId,
  DefenseStrategy,
  ThreatVectorId,
} from '../types'

/**
 * The threat actor's chain, left → right. Each stage's description is
 * specialized to the threat vector under analysis.
 */
export const ATTACK_STAGES: AttackStage[] = [
  {
    id: 'resource-acquisition',
    name: 'Resource acquisition',
    descriptions: {
      'ai-capabilities':
        'The threat actor acquires the inputs for frontier AI — compute, data, talent, and model access such as open weights or exfiltrated models.',
      cyber:
        'The threat actor acquires frontier AI capability as the input to an AI-enabled cyber attack.',
      biological:
        'The threat actor acquires frontier AI capability as the input to an AI-enabled biological attack.',
    },
  },
  {
    id: 'capability-development',
    name: 'Capability development',
    descriptions: {
      'ai-capabilities':
        'The threat actor turns those inputs into a usable frontier AI capability through training, fine-tuning, or adaptation.',
      cyber:
        'The threat actor uses frontier AI to develop an offensive cyber capability — e.g., vulnerability discovery, exploit generation, or autonomous intrusion tooling.',
      biological:
        'The threat actor uses frontier AI to develop a biological capability — e.g., pathogen design, protocol synthesis, or materials acquisition.',
    },
  },
  {
    id: 'operational-execution',
    name: 'Operational execution',
    descriptions: {
      'ai-capabilities':
        'AI capabilities uplift other vectors rather than executing an attack directly.',
      cyber:
        'The threat actor deploys the AI-enabled cyber capability against the defender to cause large-scale harm.',
      biological:
        'The threat actor deploys the AI-enabled biological capability against the defender to cause large-scale harm.',
    },
  },
]

/**
 * Which attack stages are in scope for each threat vector. A stage not listed
 * is shown grayed out (out of scope) for that vector.
 */
export const STAGE_SCOPE: Record<ThreatVectorId, AttackStageId[]> = {
  'ai-capabilities': ['resource-acquisition', 'capability-development'],
  cyber: ['capability-development', 'operational-execution'],
  biological: ['capability-development', 'operational-execution'],
}

export function isStageInScope(
  stageId: AttackStageId,
  vectorId: ThreatVectorId,
): boolean {
  return STAGE_SCOPE[vectorId].includes(stageId)
}

/** Why a stage is out of scope for the current vector (shown in its column). */
export function outOfScopeReason(stageId: AttackStageId): string {
  if (stageId === 'operational-execution') {
    return 'AI capabilities uplift other vectors rather than executing an attack — execution is analyzed under the cyber and biological vectors.'
  }
  if (stageId === 'resource-acquisition') {
    return 'The resource being acquired is frontier AI capability itself — analyzed under the AI capabilities vector.'
  }
  return ''
}

/**
 * The defender's strategies. Each carries content per attack stage it breaks
 * (the keys of `stages` decide which columns it appears under). The same
 * strategy targets a different object at each stage — interdiction stops the
 * *resources* under Resource acquisition but the *developing capability* under
 * Capability development — so summary and chain differ by stage; chain-step
 * descriptions then differ by vector. Only stage/vector pairs that are in scope
 * (see STAGE_SCOPE) are ever displayed, so other vectors are omitted below.
 *
 * Stage/vector display map:
 *   - Resource acquisition  → AI capabilities only
 *   - Capability development → all vectors
 *   - Operational execution → cyber, biological only
 *
 * Punishment carries a fourth step ("Credible threat"); the others have three.
 */
export const STRATEGIES: DefenseStrategy[] = [
  {
    id: 'interdiction',
    name: 'Interdiction',
    accent: 'accent',
    stages: {
      'resource-acquisition': {
        summary:
          'Interdict the resources the actor is acquiring, cutting off the inputs before they can become a capability.',
        chain: [
          {
            name: 'Target identification',
            descriptions: {
              'ai-capabilities':
                'Identify the compute, data, model-weight, and talent flows feeding the actor’s AI program.',
            },
          },
          {
            name: 'Capability development',
            descriptions: {
              'ai-capabilities':
                'Build controls over those inputs — compute export controls, model-weight security, and know-your-customer rules on access.',
            },
          },
          {
            name: 'Operational execution',
            descriptions: {
              'ai-capabilities':
                'Apply the controls to cut off the inputs before they become a capability.',
            },
          },
        ],
      },
      'capability-development': {
        summary:
          'Interdict the dangerous capability as it is developed, before it becomes operational.',
        chain: [
          {
            name: 'Target identification',
            descriptions: {
              'ai-capabilities':
                'Identify the actor’s training runs, fine-tuning, and points of model access.',
              cyber:
                'Identify the AI tooling and infrastructure the actor is assembling into a cyber capability.',
              biological:
                'Identify the AI tooling, synthesis access, and materials the actor is assembling into a biological capability.',
            },
          },
          {
            name: 'Capability development',
            descriptions: {
              'ai-capabilities':
                'Build means to disrupt development — access revocation, technical safeguards, and oversight.',
              cyber:
                'Build means to disrupt it — tool-access restrictions, infrastructure takedowns, and screening.',
              biological:
                'Build means to disrupt it — synthesis screening, equipment controls, and material tracking.',
            },
          },
          {
            name: 'Operational execution',
            descriptions: {
              'ai-capabilities':
                'Apply them to interdict the AI capability before it is operational.',
              cyber:
                'Apply them to interdict the cyber capability before it is operational.',
              biological:
                'Apply them to interdict the biological capability before it is operational.',
            },
          },
        ],
      },
    },
  },
  {
    id: 'denial',
    name: 'Denial',
    accent: 'success',
    stages: {
      'capability-development': {
        summary:
          'Sabotage the adversary’s capability-development program so it fails to produce a working weapon — or so the weapon fails when used.',
        chain: [
          {
            name: 'Target identification',
            descriptions: {
              'ai-capabilities':
                'Identify the adversary’s AI program — its compute, data pipeline, model, and personnel — and the points where sabotage would make it fail.',
              cyber:
                'Identify the adversary’s cyber-weapon program — its development environment, tooling, and personnel — and where it is vulnerable to sabotage.',
              biological:
                'Identify the adversary’s bioweapon program — its labs, supply chain, and personnel — and where it is vulnerable to sabotage.',
            },
          },
          {
            name: 'Capability development',
            descriptions: {
              'ai-capabilities':
                'Develop the means to sabotage it — data poisoning, model corruption, and compromise of the training pipeline.',
              cyber:
                'Develop the means to sabotage it — intrusion into the development environment and corruption of the tooling and exploits.',
              biological:
                'Develop the means to sabotage it — supply-chain interference and disruption of synthesis and scale-up.',
            },
          },
          {
            name: 'Operational execution',
            descriptions: {
              'ai-capabilities':
                'Carry out the sabotage so the program fails — or so the resulting capability is flawed and underperforms in use.',
              cyber:
                'Carry out the sabotage so the cyber weapon fails to work — or fails when it is deployed.',
              biological:
                'Carry out the sabotage so the program fails — or so the agent is non-viable when used.',
            },
          },
        ],
      },
      'operational-execution': {
        summary:
          'Deny the attack its objective as it is executed, limiting the harm it can cause.',
        chain: [
          {
            name: 'Target identification',
            descriptions: {
              cyber:
                'Identify the intrusion as it unfolds and the systems under attack.',
              biological: 'Identify the release and the populations exposed.',
            },
          },
          {
            name: 'Capability development',
            descriptions: {
              cyber:
                'Maintain active defense and response capacity for those systems.',
              biological:
                'Maintain medical countermeasures and response capacity.',
            },
          },
          {
            name: 'Operational execution',
            descriptions: {
              cyber:
                'Deploy hardening and active defense where the attack lands, limiting damage.',
              biological:
                'Deploy countermeasures and response where the attack lands, limiting casualties.',
            },
          },
        ],
      },
    },
  },
  {
    id: 'punishment',
    name: 'Punishment',
    accent: 'attention',
    stages: {
      'resource-acquisition': {
        summary:
          'Threaten penalties for acquiring the resources, deterring the actor before it begins.',
        chain: [
          {
            name: 'Target identification',
            descriptions: {
              'ai-capabilities':
                'Attribute the resource acquisition to an actor that can be held responsible.',
            },
          },
          {
            name: 'Capability development',
            descriptions: {
              'ai-capabilities':
                'Develop credible means to impose cost on an actor that acquires these inputs.',
            },
          },
          {
            name: 'Operational execution',
            descriptions: {
              'ai-capabilities':
                'Stand ready to impose those penalties if the actor proceeds to acquire them.',
            },
          },
          {
            name: 'Credible threat',
            descriptions: {
              'ai-capabilities':
                'Communicate the threat so the actor is deterred from acquiring the resources at all.',
            },
          },
        ],
      },
      'capability-development': {
        summary:
          'Threaten penalties for developing the dangerous capability, deterring the actor as it builds.',
        chain: [
          {
            name: 'Target identification',
            descriptions: {
              'ai-capabilities':
                'Attribute the AI capability’s development to a responsible actor.',
              cyber:
                'Attribute the developing cyber capability to a responsible actor.',
              biological:
                'Attribute the developing biological capability to a responsible actor.',
            },
          },
          {
            name: 'Capability development',
            descriptions: {
              'ai-capabilities':
                'Develop credible means to impose cost for developing the capability.',
              cyber:
                'Develop credible means to impose cost for building the capability.',
              biological:
                'Develop credible means to impose cost for building the capability.',
            },
          },
          {
            name: 'Operational execution',
            descriptions: {
              'ai-capabilities':
                'Stand ready to impose penalties if development proceeds.',
              cyber: 'Stand ready to retaliate if development proceeds.',
              biological: 'Stand ready to retaliate if development proceeds.',
            },
          },
          {
            name: 'Credible threat',
            descriptions: {
              'ai-capabilities':
                'Communicate the threat so the actor is deterred from developing the capability.',
              cyber:
                'Communicate the threat so the actor is deterred from building the capability.',
              biological:
                'Communicate the threat so the actor is deterred from building the capability.',
            },
          },
        ],
      },
      'operational-execution': {
        summary:
          'Threaten penalties for deploying the capability, deterring the actor from carrying out the attack.',
        chain: [
          {
            name: 'Target identification',
            descriptions: {
              cyber:
                'Attribute the attack to an actor that can be held responsible.',
              biological:
                'Attribute the attack to an actor that can be held responsible.',
            },
          },
          {
            name: 'Capability development',
            descriptions: {
              cyber:
                'Develop credible retaliatory means proportionate to the attack.',
              biological:
                'Develop credible retaliatory means proportionate to the attack.',
            },
          },
          {
            name: 'Operational execution',
            descriptions: {
              cyber: 'Stand ready to retaliate once the attack is executed.',
              biological:
                'Stand ready to retaliate once the attack is executed.',
            },
          },
          {
            name: 'Credible threat',
            descriptions: {
              cyber:
                'Communicate the threat so the actor is deterred from launching the attack.',
              biological:
                'Communicate the threat so the actor is deterred from launching the attack.',
            },
          },
        ],
      },
    },
  },
]
