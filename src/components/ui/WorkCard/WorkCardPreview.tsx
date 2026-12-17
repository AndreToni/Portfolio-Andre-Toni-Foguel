'use client'

import { type CSSProperties, type FC, useEffect, useState } from 'react'
import type { WorkPreview } from '@/types'
import styles from './WorkCardPreview.module.css'

/** Milissegundos de cada tela */
const STEP = 2800
/** Milissegundos por caractere digitado no terminal */
const TYPE_SPEED = 28

/**
 * WorkCardPreview — a imagem do card: o produto sobre um fundo escuro com grade e
 * névoa roxa. Em repouso mostra a primeira tela; no hover, o dispositivo sobe e
 * percorre as telas do case. No DS, as camadas do sistema se separam (vista explodida).
 */
export const WorkCardPreview: FC<{ preview: WorkPreview; active: boolean }> = ({
  preview,
  active,
}) => {
  const { device, screens, url, terminal } = preview
  const [step, setStep] = useState(0)
  const cycles = device !== 'stack' && screens.length > 1

  /* Avança as telas enquanto o mouse está no card; volta ao início ao sair */
  useEffect(() => {
    if (!active || !cycles) {
      setStep(0)
      return
    }
    const id = window.setInterval(() => setStep((s) => s + 1), STEP)
    return () => window.clearInterval(id)
  }, [active, cycles])

  const current = step % screens.length

  return (
    <div
      className={`${styles.Preview} ${active ? styles['Preview--active'] : ''}`}
      aria-hidden="true"
    >
      {/* Fundo: grade de pontos, névoa roxa e um feixe de luz */}
      <span className={styles.Preview__Grid} />
      <span className={`${styles.Preview__Glow} ${styles['Preview__Glow--a']}`} />
      <span className={`${styles.Preview__Glow} ${styles['Preview__Glow--b']}`} />
      <span className={styles.Preview__Beam} />

      {device === 'stack' ? (
        /* Camadas do Design System; no hover cada uma sobe y% (vista explodida) */
        <div className={styles.Stack}>
          {screens.map((s, i) => (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              key={s.src}
              src={s.src}
              alt=""
              className={styles.Stack__Layer}
              style={{ '--lift': `-${s.y ?? 0}%`, '--i': i } as CSSProperties}
            />
          ))}
        </div>
      ) : (
        <div className={`${styles.Device} ${styles[`Device--${device}`]}`}>
          {device === 'desktop' && (
            <div className={styles.Device__Bar}>
              <i />
              <i />
              <i />
              {url && <span className={styles.Device__Url}>{url}</span>}
            </div>
          )}
          <div className={styles.Device__Screen}>
            {device === 'phone' && <StatusBar />}
            <div className={styles.Device__View}>
            {screens.map((s, i) => (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                key={s.src}
                src={s.src}
                alt=""
                loading={i === 0 ? undefined : 'lazy'}
                className={[
                  styles.Device__Img,
                  i === current && styles['Device__Img--on'],
                  i === current && active && styles['Device__Img--run'],
                ]
                  .filter(Boolean)
                  .join(' ')}
                style={{ '--scroll': `-${s.scroll ?? 0}%`, '--step': `${STEP}ms` } as CSSProperties}
              />
            ))}
            </div>
          </div>
        </div>
      )}

      {terminal && <Terminal lines={terminal} active={active} />}

      {/* Indicador das telas (só no hover) */}
      {cycles && (
        <span className={styles.Preview__Dots}>
          {screens.map((s, i) => (
            <span
              key={s.src}
              className={`${styles.Preview__Dot} ${active && i === current ? styles['Preview__Dot--on'] : ''}`}
              style={{ '--step': `${STEP}ms` } as CSSProperties}
            />
          ))}
        </span>
      )}
    </div>
  )
}

/** Barra de status do iPhone: hora, Dynamic Island, sinal, Wi-Fi e bateria */
const StatusBar: FC = () => (
  <div className={styles.StatusBar}>
    <span className={styles.StatusBar__Time}>9:41</span>
    <span className={styles.StatusBar__Island} />
    <span className={styles.StatusBar__Icons}>
      <svg viewBox="0 0 18 12" aria-hidden="true">
        <rect x="0" y="8" width="3" height="4" rx="1" />
        <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
        <rect x="10" y="3" width="3" height="9" rx="1" />
        <rect x="15" y="0" width="3" height="12" rx="1" />
      </svg>
      <svg viewBox="0 0 16 12" aria-hidden="true">
        <path d="M8 2.6c2.3 0 4.4.9 6 2.4l1.2-1.3A10.4 10.4 0 0 0 8 .8C5.3.8 2.7 1.8.8 3.7L2 5c1.6-1.5 3.7-2.4 6-2.4Z" />
        <path d="M8 6.2c1.3 0 2.5.5 3.4 1.3l1.2-1.3A6.9 6.9 0 0 0 8 4.4c-1.7 0-3.3.6-4.6 1.8l1.2 1.3c.9-.8 2.1-1.3 3.4-1.3Z" />
        <path d="M8 9.6c.5 0 1 .2 1.3.5L8 11.5l-1.3-1.4c.3-.3.8-.5 1.3-.5Z" />
      </svg>
      <svg viewBox="0 0 27 12" aria-hidden="true">
        <rect x="0.5" y="0.5" width="23" height="11" rx="3" fill="none" stroke="currentColor" opacity="0.4" />
        <rect x="2" y="2" width="20" height="8" rx="1.8" />
        <path d="M25 4v4c.8-.3 1.3-1.1 1.3-2S25.8 4.3 25 4Z" opacity="0.4" />
      </svg>
    </span>
  </div>
)

/** Terminal que digita os comandos linha a linha enquanto o card está ativo */
const Terminal: FC<{ lines: string[]; active: boolean }> = ({ lines, active }) => {
  const full = lines.join('\n')
  /* Em repouso mostra o texto completo; no hover, digita desde o começo */
  const [chars, setChars] = useState(full.length)

  useEffect(() => {
    if (!active) {
      setChars(full.length)
      return
    }
    setChars(0)
    const id = window.setInterval(
      () => setChars((c) => (c >= full.length + 40 ? 0 : c + 1)),
      TYPE_SPEED
    )
    return () => window.clearInterval(id)
  }, [active, full.length])

  const typed = full.slice(0, chars).split('\n')

  return (
    <div className={styles.Terminal}>
      <div className={styles.Terminal__Bar}>
        <i />
        <i />
        <i />
        <span>claude</span>
      </div>
      <div className={styles.Terminal__Body}>
        {typed.map((line, i) => (
          <div key={i} className={line.startsWith('✓') ? styles.Terminal__Ok : undefined}>
            {line.startsWith('✓') ? (
              line
            ) : (
              <>
                <span className={styles.Terminal__Prompt}>›</span> {line}
              </>
            )}
            {i === typed.length - 1 && <span className={styles.Terminal__Caret} />}
          </div>
        ))}
      </div>
    </div>
  )
}
