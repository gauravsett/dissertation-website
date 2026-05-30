import { SegmentedControl } from '@primer/react'
import { THREAT_ACTORS, THREAT_VECTORS } from '../data/scenario'
import type { ThreatActorId, ThreatVectorId } from '../types'
import styles from './ScenarioSelector.module.css'

interface Props {
  actorId: ThreatActorId
  vectorId: ThreatVectorId
  onActorChange: (id: ThreatActorId) => void
  onVectorChange: (id: ThreatVectorId) => void
}

export function ScenarioSelector({
  actorId,
  vectorId,
  onActorChange,
  onVectorChange,
}: Props) {
  const actor = THREAT_ACTORS.find((a) => a.id === actorId)!
  const vector = THREAT_VECTORS.find((v) => v.id === vectorId)!

  return (
    <section className={styles.selector} aria-label="Scenario under analysis">
      <div className={styles.controls}>
        <div className={styles.group}>
          <span className={styles.label} id="threat-actor-label">
            Threat actor
          </span>
          <SegmentedControl
            aria-labelledby="threat-actor-label"
            fullWidth
            onChange={(i) => onActorChange(THREAT_ACTORS[i].id)}
          >
            {THREAT_ACTORS.map((a) => (
              <SegmentedControl.Button key={a.id} selected={a.id === actorId}>
                {a.name}
              </SegmentedControl.Button>
            ))}
          </SegmentedControl>
        </div>

        <div className={styles.group}>
          <span className={styles.label} id="threat-vector-label">
            Threat vector
          </span>
          <SegmentedControl
            aria-labelledby="threat-vector-label"
            fullWidth
            onChange={(i) => onVectorChange(THREAT_VECTORS[i].id)}
          >
            {THREAT_VECTORS.map((v) => (
              <SegmentedControl.Button key={v.id} selected={v.id === vectorId}>
                {v.name}
              </SegmentedControl.Button>
            ))}
          </SegmentedControl>
        </div>
      </div>

      <p className={styles.summary}>
        Analyzing a <strong>{actor.name.toLowerCase()}</strong> threat actor
        (e.g.&nbsp;{actor.analogs}) and the{' '}
        <strong>{vector.name}</strong> threat vector. {actor.description}{' '}
        {vector.description}
      </p>
    </section>
  )
}
