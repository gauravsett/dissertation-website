import styles from './DefenseChainStep.module.css'

interface Props {
  /** Step name (title), fixed across vectors. */
  name: string
  /** Step description, already resolved for the current threat vector. */
  description: string
  /** 1-based position within the strategy's chain. */
  index: number
  /** Whether a vertical connector to the next step should be drawn. */
  hasNext: boolean
}

export function DefenseChainStep({ name, description, index, hasNext }: Props) {
  return (
    <li className={styles.step}>
      <div className={styles.marker} aria-hidden="true">
        <span className={styles.dot}>{index}</span>
        {hasNext && <span className={styles.line} />}
      </div>
      <div className={styles.body}>
        <p className={styles.name}>{name}</p>
        <p className={styles.description}>{description}</p>
      </div>
    </li>
  )
}
