'use client'

import { type FC, useEffect, useState } from 'react'
import { LegoBuild } from './LegoBuild'
import styles from './Preloader.module.css'

interface PreloaderProps {
  onComplete?: () => void
}

/** Momentos da splash (ms): as peças montam, seguram, desmontam e a tela sobe */
const EXIT_AT = 2300
const DONE_AT = 2900

/**
 * Preloader — splash com um lego que se monta peça por peça (cada tijolo encaixa
 * nos pinos do de baixo), se desmonta e então a tela sobe.
 */
export const Preloader: FC<PreloaderProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'visible' | 'exiting' | 'done'>('visible')

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('exiting'), EXIT_AT)
    const t2 = setTimeout(() => {
      setPhase('done')
      onComplete?.()
    }, DONE_AT)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [onComplete])

  if (phase === 'done') return null

  return (
    <div
      className={styles.Preloader}
      data-phase={phase}
      role="status"
      aria-label="Carregando"
      aria-live="polite"
    >
      <div className={styles.Preloader__Stack} aria-hidden="true">
        <LegoBuild />
      </div>
    </div>
  )
}
