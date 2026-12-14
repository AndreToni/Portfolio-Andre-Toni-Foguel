import { type FC, type ReactNode } from 'react'
import { SectionReveal } from '@/components/ui/SectionReveal/SectionReveal'
import styles from './CaseQuote.module.css'

interface CaseQuoteProps {
  children: ReactNode
}

/**
 * CaseQuote — citação em destaque, largura total.
 * Fonte de display em itálico, entre aspas, sobre o fundo de marca.
 */
export const CaseQuote: FC<CaseQuoteProps> = ({ children }) => (
  <section className={styles.CaseQuote} data-header-theme="red" aria-label="Citação">
    <SectionReveal className={styles.CaseQuote__Inner}>
      <blockquote className={styles.CaseQuote__Quote}>
        <p className={styles.CaseQuote__Text}>
          <span className={styles.CaseQuote__Mark} aria-hidden="true">“</span>
          {children}
          <span className={styles.CaseQuote__Mark} aria-hidden="true">”</span>
        </p>
      </blockquote>
    </SectionReveal>
  </section>
)
