import { type FC } from 'react'
import type { ProcessStepData } from '@/types'
import styles from './ProcessStep.module.css'

/* Une as duas últimas palavras com espaço não quebrável: a última linha nunca fica com uma palavra só */
const noWidow = (text: string) => text.replace(/\s+(\S+)\s*$/, '\u00A0$1')

interface ProcessStepProps extends ProcessStepData {
  isLast?: boolean
}

export const ProcessStep: FC<ProcessStepProps> = ({
  number,
  title,
  description,
  isLast = false,
}) => {
  return (
    <div
      className={[styles.ProcessStep, isLast ? styles['ProcessStep--last'] : '']
        .filter(Boolean)
        .join(' ')}
    >
      <div className={styles.ProcessStep__Number} aria-hidden="true">
        {number}
      </div>

      <div className={styles.ProcessStep__Content}>
        <h3 className={styles.ProcessStep__Title}>{title}</h3>
        <p className={styles.ProcessStep__Description}>{noWidow(description)}</p>
      </div>
    </div>
  )
}
