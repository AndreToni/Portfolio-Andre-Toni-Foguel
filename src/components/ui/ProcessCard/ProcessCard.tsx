import { type FC, type ReactNode } from 'react'
import styles from './ProcessCard.module.css'

export type ProcessCardTone = 'purple' | 'black' | 'white' | 'orange' | 'lilac'

interface ProcessCardProps {
  number: string
  title: string
  description: string
  icon: ReactNode
  tone: ProcessCardTone
}

/* Une as duas últimas palavras: a última linha nunca fica com uma palavra só */
const noWidow = (text: string) => text.replace(/\s+(\S+)\s*$/, '\u00A0$1')

export const ProcessCard: FC<ProcessCardProps> = ({ number, title, description, icon, tone }) => (
  <article className={`${styles.ProcessCard} ${styles[`ProcessCard--${tone}`]}`}>
    <div className={styles.ProcessCard__Top}>
      <span className={styles.ProcessCard__Icon} aria-hidden="true">
        {icon}
      </span>
      <span className={styles.ProcessCard__Number}>{number}</span>
    </div>

    <div className={styles.ProcessCard__Body}>
      <h3 className={styles.ProcessCard__Title}>{title}</h3>
      <p className={styles.ProcessCard__Description}>{noWidow(description)}</p>
    </div>

    <span className={styles.ProcessCard__Rule} aria-hidden="true" />
  </article>
)
