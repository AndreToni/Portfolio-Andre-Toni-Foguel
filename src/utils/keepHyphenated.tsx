import type { ReactNode } from 'react'

/**
 * Impede que palavras hifenizadas (ex.: "back-office") quebrem no hífen
 * em títulos: cada uma vira um span sem quebra de linha.
 */
export function keepHyphenated(text: string): ReactNode {
  return text.split(/(\S+-\S+)/).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} style={{ whiteSpace: 'nowrap' }}>
        {part}
      </span>
    ) : (
      part
    ),
  )
}
