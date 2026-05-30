import { useState } from 'react'
import { STRATEGIES } from './data/chains'
import { DefenseMatrix } from './components/DefenseMatrix'
import { ScenarioSelector } from './components/ScenarioSelector'
import type { ThreatActorId, ThreatVectorId } from './types'
import styles from './App.module.css'

export default function App() {
  const [actorId, setActorId] = useState<ThreatActorId>('rival')
  const [vectorId, setVectorId] = useState<ThreatVectorId>('ai-capabilities')

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>
          Counter-AI Strategy: Attack/Defense Chain Matrix
        </h1>
        <p className={styles.intro}>
          A counter-AI strategy model. A <strong>threat actor</strong> (a foreign
          adversary) seeks to cause large-scale harm with frontier AI, while the{' '}
          <strong>defender</strong> (the United States) employs strategies to
          prevent it. Choose the threat actor and vector below; the vector
          reshapes the chain &mdash; for a cyber or biological attack, the
          resource being acquired is AI capability itself, so that stage is
          analyzed under the AI&nbsp;capabilities vector instead. The actor&rsquo;s
          chain runs left&nbsp;&rarr;&nbsp;right; under each stage sit the defense
          strategies that <em>break</em> it &mdash; interdiction, denial, and
          punishment, drawn from deterrence theory. Expand a strategy to see its
          ordered defense chain. A strategy that breaks more than one stage
          appears under each, mirroring how an ATT&amp;CK technique can live under
          multiple tactics.
        </p>

        <ul className={styles.legend} aria-label="Color legend">
          <li className={styles.legendItem}>
            <span
              className={`${styles.swatch} ${styles.swatchAttack}`}
              aria-hidden="true"
            />
            Attack stage
          </li>
          {STRATEGIES.map((s) => (
            <li key={s.id} className={styles.legendItem}>
              <span
                className={styles.swatch}
                data-accent={s.accent}
                aria-hidden="true"
              />
              {s.name}
            </li>
          ))}
        </ul>
      </header>

      <ScenarioSelector
        actorId={actorId}
        vectorId={vectorId}
        onActorChange={setActorId}
        onVectorChange={setVectorId}
      />

      <main>
        <DefenseMatrix vectorId={vectorId} />
      </main>

      <footer className={styles.footer}>
        <p>
          Modeled on the MITRE ATT&amp;CK matrix layout. Strategy framing drawn
          from deterrence theory (interdiction&nbsp;/&nbsp;denial&nbsp;/&nbsp;punishment).
        </p>
      </footer>
    </div>
  )
}
