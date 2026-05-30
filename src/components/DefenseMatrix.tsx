import { useMemo, useState } from 'react'
import { Button } from '@primer/react'
import { FoldIcon, UnfoldIcon } from '@primer/octicons-react'
import { ATTACK_STAGES, STRATEGIES, isStageInScope } from '../data/chains'
import type { AttackStageId, ThreatVectorId } from '../types'
import { AttackStageHeader } from './AttackStageHeader'
import { StrategyCard } from './StrategyCard'
import styles from './DefenseMatrix.module.css'

interface Props {
  vectorId: ThreatVectorId
}

/** A card is one (stage, strategy) pairing — a strategy repeats per column. */
interface Cell {
  key: string
  stageId: AttackStageId
  strategy: (typeof STRATEGIES)[number]
}

/** Every card the matrix could render, derived from the data. */
const CELLS: Cell[] = ATTACK_STAGES.flatMap((stage) =>
  STRATEGIES.filter((s) => s.stages[stage.id]).map((strategy) => ({
    key: `${stage.id}:${strategy.id}`,
    stageId: stage.id,
    strategy,
  })),
)

export function DefenseMatrix({ vectorId }: Props) {
  // Open/closed state keyed by cell key; default expanded so content is visible.
  const [openMap, setOpenMap] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(CELLS.map((c) => [c.key, true])),
  )

  // Only cards in stages that are in scope for the current vector are shown.
  const visibleCells = useMemo(
    () => CELLS.filter((c) => isStageInScope(c.stageId, vectorId)),
    [vectorId],
  )

  const allOpen = useMemo(
    () => visibleCells.every((c) => openMap[c.key]),
    [visibleCells, openMap],
  )
  const allClosed = useMemo(
    () => visibleCells.every((c) => !openMap[c.key]),
    [visibleCells, openMap],
  )

  const setAll = (open: boolean) =>
    setOpenMap((prev) => ({
      ...prev,
      ...Object.fromEntries(visibleCells.map((c) => [c.key, open])),
    }))

  const toggle = (key: string) =>
    setOpenMap((prev) => ({ ...prev, [key]: !prev[key] }))

  return (
    <section aria-label="Attack/defense matrix">
      <div className={styles.toolbar}>
        <Button
          size="small"
          leadingVisual={UnfoldIcon}
          onClick={() => setAll(true)}
          disabled={allOpen}
        >
          Expand all
        </Button>
        <Button
          size="small"
          leadingVisual={FoldIcon}
          onClick={() => setAll(false)}
          disabled={allClosed}
        >
          Collapse all
        </Button>
      </div>

      <div className={styles.grid}>
        {ATTACK_STAGES.map((stage, stageIndex) => {
          const inScope = isStageInScope(stage.id, vectorId)
          const cells = visibleCells.filter((c) => c.stageId === stage.id)
          return (
            <div key={stage.id} className={styles.column}>
              <AttackStageHeader
                stage={stage}
                index={stageIndex + 1}
                hasNext={stageIndex < ATTACK_STAGES.length - 1}
                vectorId={vectorId}
                inScope={inScope}
              />
              {inScope && (
                <div className={styles.cards}>
                  {cells.map((cell) => (
                    <StrategyCard
                      key={cell.key}
                      strategy={cell.strategy}
                      stageId={cell.stageId}
                      open={!!openMap[cell.key]}
                      onToggle={() => toggle(cell.key)}
                      regionId={`region-${cell.key.replace(':', '-')}`}
                      vectorId={vectorId}
                    />
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
