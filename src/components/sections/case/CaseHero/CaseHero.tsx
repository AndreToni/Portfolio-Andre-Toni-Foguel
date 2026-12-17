import { type CSSProperties, type FC } from 'react'
import Image from 'next/image'
import type { CaseData } from '@/content/cases'
import { Breadcrumb } from '@/components/ui/Breadcrumb/Breadcrumb'
import { ImageLightbox } from '@/components/ui/ImageLightbox/ImageLightbox'
import { keepHyphenated } from '@/utils/keepHyphenated'
import styles from './CaseHero.module.css'

export type CaseHeroData = Pick<
  CaseData,
  'title' | 'subtitle' | 'category' | 'company' | 'segment' | 'platform' | 'year' | 'role' | 'duration'
> & {
  /** Texto do card de KPI — sem ele, o card não aparece */
  kpi?: string
  /** Imagem de capa full-width — opcional */
  coverImage?: string
  /** Esconde a imagem de capa sem apagá-la (para reativar, remova a opção) */
  hideCover?: boolean
  /** Rótulo do card de KPI — padrão "Resultado" */
  kpiLabel?: string
  /** Rótulo do campo de segmento — padrão "Segmento" */
  segmentLabel?: string
  /** Mostra o nome da empresa como escrito (ex.: "levva"), sem caixa alta */
  keepCompanyCase?: boolean
}

interface CaseHeroProps {
  data: CaseHeroData
}

/**
 * CaseHero — primeira dobra do case.
 * Fundo: var(--color-section-red).
 * Layout: meta + título à esquerda · imagem de capa à direita (desktop).
 */
export const CaseHero: FC<CaseHeroProps> = ({ data }) => {
  /* Empresa, Ano e Papel sempre aparecem; os demais são opcionais */
  const cover = data.hideCover ? undefined : data.coverImage
  const metaCount = 3 + [data.segment, data.platform, data.duration].filter(Boolean).length

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Trabalhos', href: '/#trabalhos' },
    { label: data.title },
  ]

  return (
    <section
      className={`${styles.CaseHero} ${cover ? '' : styles['CaseHero--noCover']}`}
      data-header-theme="red"
      aria-label={`Case: ${data.title}`}
    >
      {/* Conteúdo limitado a 1200px */}
      <div className={styles.CaseHero__Inner}>
        <div className={styles.CaseHero__Content}>
          <Breadcrumb items={breadcrumbs} theme="on-red" />

          <div className={styles.CaseHero__HeaderGroup}>

            <div className={styles.CaseHero__TitleGroup}>
              <span className={styles.CaseHero__Category}>{data.category}</span>

              <h1 className={styles.CaseHero__Title}>{keepHyphenated(data.title)}</h1>

              <p className={styles.CaseHero__Subtitle}>{keepHyphenated(data.subtitle)}</p>

              {/* KPI Goal Card */}
              {data.kpi && (
                <div className={styles.CaseHero__KpiCard}>
                  <span className={styles.CaseHero__KpiLabel}>{data.kpiLabel ?? 'Resultado'}</span>
                  <p className={styles.CaseHero__KpiText}>{keepHyphenated(data.kpi)}</p>
                </div>
              )}
            </div>

            {/* Grid de meta — uma coluna por item, ocupando toda a largura */}
            <dl
              className={styles.CaseHero__Meta}
              style={{ '--meta-cols': metaCount } as CSSProperties}
            >
              <div className={styles.CaseHero__MetaItem}>
                <dt className={styles.CaseHero__MetaLabel}>Empresa</dt>
                <dd
                  className={`${styles.CaseHero__MetaValue} ${data.keepCompanyCase ? styles['CaseHero__MetaValue--asIs'] : ''}`}
                >
                  {data.company}
                </dd>
              </div>
              {data.segment && (
                <div className={styles.CaseHero__MetaItem}>
                  <dt className={styles.CaseHero__MetaLabel}>{data.segmentLabel ?? 'Segmento'}</dt>
                  <dd className={styles.CaseHero__MetaValue}>{data.segment}</dd>
                </div>
              )}
              {data.platform && (
                <div className={styles.CaseHero__MetaItem}>
                  <dt className={styles.CaseHero__MetaLabel}>Plataforma</dt>
                  <dd className={styles.CaseHero__MetaValue}>{data.platform}</dd>
                </div>
              )}
              <div className={styles.CaseHero__MetaItem}>
                <dt className={styles.CaseHero__MetaLabel}>Ano</dt>
                <dd className={styles.CaseHero__MetaValue}>{data.year}</dd>
              </div>
              <div className={styles.CaseHero__MetaItem}>
                <dt className={styles.CaseHero__MetaLabel}>Papel</dt>
                <dd className={styles.CaseHero__MetaValue}>{data.role}</dd>
              </div>
              {data.duration && (
                <div className={styles.CaseHero__MetaItem}>
                  <dt className={styles.CaseHero__MetaLabel}>Duração</dt>
                  <dd className={styles.CaseHero__MetaValue}>{data.duration}</dd>
                </div>
              )}
            </dl>
          </div>

        </div>
      </div>

      {/* Imagem de capa — full-width, altura natural da imagem, focal center */}
      {cover && (
      <ImageLightbox src={cover} alt={`Capa do case ${data.title}`} className={styles.CaseHero__Cover}>
        <Image
          src={cover}
          alt={`Capa do case ${data.title}`}
          width={1920}
          height={1080}
          sizes="100vw"
          className={styles.CaseHero__CoverImg}
          priority
        />
      </ImageLightbox>
      )}
    </section>
  )
}
