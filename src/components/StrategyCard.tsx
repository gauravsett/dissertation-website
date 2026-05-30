import { ChevronDownIcon, ChevronRightIcon } from '@primer/octicons-react'
import type { AttackStageId, DefenseStrategy, ThreatVectorId } from '../types'
import { DefenseChainStep } from './DefenseChainStep'
import styles from './StrategyCard.module.css'

interface Props {
  strategy: DefenseStrategy
  /** Attack stage this card sits under — selects the strategy's stage content. */
  stageId: AttackStageId
  open: boolean
  onToggle: () => void
  /** Unique id for the disclosure region (a strategy repeats across columns). */
  regionId: string
  /** Threat vector under analysis — selects each chain step's description. */
  vectorId: ThreatVectorId
}

export function StrategyCard({
  strategy,
  stageId,
  open,
  onToggle,
  regionId,
  vectorId,
}: Props) {
  const headerId = `${regionId}-header`
  // A card is only rendered for a stage the strategy breaks, so content exists.
  const content = strategy.stages[stageId]!
  const stepCount = content.chain.length

  return (
    <div className={styles.card} data-accent={strategy.accent}>
      <h3 className={styles.headerHeading}>
        <button
          type="button"
          id={headerId}
          className={styles.header}
          aria-expanded={open}
          aria-controls={regionId}
          onClick={onToggle}
        >
          <span className={styles.chevron} aria-hidden="true">
            {open ? <ChevronDownIcon size={16} /> : <ChevronRightIcon size={16} />}
          </span>
          <span className={styles.name}>{strategy.name}</span>
          <span className={styles.count}>{stepCount} steps</span>
        </button>
      </h3>

      <div
        id={regionId}
        role="region"
        aria-labelledby={headerId}
        className={styles.body}
        hidden={!open}
      >
        <p className={styles.summary}>{content.summary}</p>
        <ol className={styles.chain}>
          {content.chain.map((step, i) => (
            <DefenseChainStep
              key={step.name}
              name={step.name}
              description={step.descriptions[vectorId] ?? ''}
              index={i + 1}
              hasNext={i < content.chain.length - 1}
            />
          ))}
        </ol>
      </div>
    </div>
  )
}
