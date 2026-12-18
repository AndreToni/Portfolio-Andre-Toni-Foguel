'use client'

import { useEffect, useState } from 'react'
import styles from './HeroScroll.module.css'

/**
 * HeroScroll — indicador de scroll para desktop (≥1200px).
 * Composto por: mark TF · label "ROLAR" · dot animado.
 * Desaparece ao rolar além da hero.
 */
export const HeroScroll = () => {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const onScroll = () => setHidden(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={`${styles.HeroScroll} ${hidden ? styles['HeroScroll--hidden'] : ''}`}
      aria-hidden="true"
    >
      {/* Mark TF inline — mesmo desenho do ícone novo, com as letras vazadas */}
      <svg
        className={styles.HeroScroll__Mark}
        viewBox="0 0 76 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M31.2656 10.8535H75.0869V70.3076H0V10.8535H9.31543V0H31.2656V10.8535ZM24.8496 24.543V28.5186H29.6113V57.6719H34.1045V28.5186H38.5771V57.6719H43.0498V42.8887H49.9854V38.9131H43.0498V28.5186H50.3994V24.543H24.8496Z"
        />
        <path fillRule="evenodd" clipRule="evenodd" d="M43.7402 0H65.6102V10.854H43.7402V0Z" />
      </svg>

      {/* Label */}
      <span className={styles.HeroScroll__Label}>Rolar</span>

      {/* Arrow */}
      <svg
        className={styles.HeroScroll__Arrow}
        viewBox="0 0 12 8"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M1 1L6 7L11 1"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Dot */}
      <span className={styles.HeroScroll__Dot} />
    </div>
  )
}
