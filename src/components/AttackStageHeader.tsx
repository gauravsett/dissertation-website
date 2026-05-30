import { ChevronRightIcon } from '@primer/octicons-react'
import type { AttackStage, ThreatVectorId } from '../types'
import { outOfScopeReason } from '../data/chains'
import styles from './AttackStageHeader.module.css'

interface Props {
  stage: AttackStage
  /** 1-based position, shown as the stage number. */
  index: number
  /** Whether a connector to the next stage should be drawn. */
  hasNext: boolean
  /** Threat vector under analysis — selects the stage description. */
  vectorId: ThreatVectorId
  /** Whether this stage is in scope for the current vector. */
  inScope: boolean
}

export function AttackStageHeader({
  stage,
  index,
  hasNext,
  vectorId,
  inScope,
}: Props) {
  return (
    <div
      className={styles.header}
      data-out-of-scope={inScope ? undefined : ''}
    >
      <div className={styles.row}>
        <span className={styles.number} aria-hidden="true">
          {index}
        </span>
        <h2 className={styles.name}>{stage.name}</h2>
        {hasNext && (
          <span className={styles.connector} aria-hidden="true">
            <ChevronRightIcon size={16} />
          </span>
        )}
      </div>
      {inScope ? (
        <p className={styles.description}>{stage.descriptions[vectorId]}</p>
      ) : (
        <p className={styles.outOfScope}>
          <span className={styles.outOfScopeTag}>Out of scope</span>
          {outOfScopeReason(stage.id)}
        </p>
      )}
    </div>
  )
}
