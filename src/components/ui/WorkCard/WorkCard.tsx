'use client'

import { Fragment, type FC } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Star } from 'lucide-react'
import type { Work } from '@/types'
import { useCardCursor } from '@/hooks/useCardCursor'
import { CardCursor } from '@/components/ui/CardCursor/CardCursor'
import { Tag } from '@/components/ui/Tag/Tag'
import { WorkCardPreview } from './WorkCardPreview'
import { keepHyphenated } from '@/utils/keepHyphenated'
import styles from './WorkCard.module.css'

interface WorkCardProps extends Work {
  index: number
}

export const WorkCard: FC<WorkCardProps> = ({
  title,
  description,
  category,
  image,
  href,
  featured,
  preview,
  index,
}) => {
  const { cursor, cardHandlers } = useCardCursor()

  return (
    <article
      className={`${styles.WorkCard} ${featured ? styles['WorkCard--featured'] : ''}`}
      data-analytics={`portfolio_card_${index + 1}`}
      {...cardHandlers}
    >
      {/* Cursor customizado — segue o mouse */}
      <CardCursor {...cursor} />

      {/* Stretched link — makes the entire card clickable */}
      <Link
        href={href}
        className={styles.WorkCard__StretchedLink}
        aria-label={`Ver case: ${title}`}
        data-analytics={`portfolio_card_cta_${index + 1}`}
      />

      {/* Image */}
      <div className={styles.WorkCard__ImageWrap}>
        <div className={styles.WorkCard__ImageInner}>
          {image && !preview && (
            <Image
              src={image}
              alt={title}
              fill
              sizes={featured ? '(max-width: 860px) 100vw, 60vw' : '(max-width: 860px) 100vw, 50vw'}
              priority={featured ? true : undefined}
              className={styles.WorkCard__Image}
            />
          )}
          <div className={styles.WorkCard__Overlay} aria-hidden="true" />
          {preview && <WorkCardPreview preview={preview} active={cursor.visible} />}
          {featured && (
            <span className={styles.WorkCard__Badge}>
              <Star size={14} aria-hidden="true" />
              {featured.label}
            </span>
          )}
        </div>
      </div>

      {/* Meta */}
      <div className={styles.WorkCard__Body}>
        <Tag label={category} theme="light" />
        <h3 className={styles.WorkCard__Title}>{keepHyphenated(title)}</h3>
        <p className={styles.WorkCard__Description}>{keepHyphenated(description)}</p>

        {featured && (
          <dl className={styles.WorkCard__Metrics}>
            {featured.metrics.map((m) => (
              <div key={m.label} className={styles.WorkCard__Metric}>
                <dt className={styles.WorkCard__MetricLabel}>{m.label}</dt>
                <dd className={styles.WorkCard__MetricValue}>
                  {/* Só quebra nos espaços (ex.: depois da seta), nunca dentro de "1–2h" */}
                  {m.value.split(' ').map((part, i) => (
                    <Fragment key={i}>
                      {i > 0 && ' '}
                      <span className={styles.WorkCard__MetricPart}>{part}</span>
                    </Fragment>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {/* Visual indicator only — card link handles navigation */}
        <span className={styles.WorkCard__Link} aria-hidden="true">
          <span>Ver mais</span>
          <ArrowRight size={16} aria-hidden="true" />
        </span>
      </div>
    </article>
  )
}
