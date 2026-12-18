'use client'

import { type FC } from 'react'
import { CheckCheck, Compass, Hand, PenTool, Search, Target } from 'lucide-react'
import { PROCESS_STEPS } from '@/content/process'
import { CardStack, type CardStackItem } from '@/components/ui/CardStack/CardStack'
import { ProcessCard, type ProcessCardTone } from '@/components/ui/ProcessCard/ProcessCard'
import { SectionReveal } from '@/components/ui/SectionReveal/SectionReveal'
import styles from './ProcessSection.module.css'

/* Uma cor cheia e um ícone por etapa, na ordem do processo */
const TONES: ProcessCardTone[] = ['purple', 'black', 'white', 'orange', 'lilac']
const ICONS = [Search, Target, Compass, PenTool, CheckCheck]

const ITEMS: CardStackItem[] = PROCESS_STEPS.map((step, i) => {
  const Icon = ICONS[i % ICONS.length]
  return {
    id: step.number,
    label: `Etapa ${step.number}: ${step.title}`,
    content: (
      <ProcessCard
        number={step.number}
        title={step.title}
        description={step.description}
        tone={TONES[i % TONES.length]}
        icon={<Icon size={22} strokeWidth={1.75} />}
      />
    ),
  }
})

export const ProcessSection: FC = () => {
  return (
    <section
      className={styles.ProcessSection}
      data-header-theme="light"
      id="processo"
      aria-label="Como trabalho"
    >
      <div className={styles.ProcessSection__Inner}>

        <SectionReveal className={styles.ProcessSection__Header}>
          <div className={styles.ProcessSection__Heading}>
            <span className={styles.ProcessSection__Label} aria-hidden="true">
              COMO TRABALHO
            </span>
            <h2 className={styles.ProcessSection__Title}>Processo claro, resultado previsível</h2>
          </div>

          {/* Instrução da interação, à direita no desktop */}
          <div className={styles.ProcessSection__Hint}>
            <span className={styles.ProcessSection__HintIcon} aria-hidden="true">
              <Hand size={20} strokeWidth={1.75} />
            </span>
            <p className={styles.ProcessSection__HintText}>
              <strong>Arraste o card para o lado</strong>
              <span>para ver a próxima etapa do processo.</span>
            </p>
          </div>
        </SectionReveal>

        <SectionReveal className={styles.ProcessSection__StackWrap}>
          <CardStack items={ITEMS} className={styles.ProcessSection__Stack} />
        </SectionReveal>

      </div>
    </section>
  )
}
