'use client'

import { type FC } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from '@/components/ui/Icon/Icon'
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
  preview,
  index,
}) => {
  const { cursor, cardHandlers } = useCardCursor()

  return (
    <article
      className={styles.WorkCard}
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
              sizes="(max-width: 860px) 100vw, 40vw"
              priority={index < 2 ? true : undefined}
              className={styles.WorkCard__Image}
            />
          )}
          <div className={styles.WorkCard__Overlay} aria-hidden="true" />
          {preview && <WorkCardPreview preview={preview} active={cursor.visible} />}
        </div>
      </div>

      {/* Meta */}
      <div className={styles.WorkCard__Body}>
        <Tag label={category} theme="light" />
        <h3 className={styles.WorkCard__Title}>{keepHyphenated(title)}</h3>
        <p className={styles.WorkCard__Description}>{keepHyphenated(description)}</p>


        {/* Visual indicator only — card link handles navigation */}
        <span className={styles.WorkCard__Link} aria-hidden="true">
          <span>Ver mais</span>
          <ArrowRight size={16} aria-hidden="true" />
        </span>
      </div>
    </article>
  )
}
