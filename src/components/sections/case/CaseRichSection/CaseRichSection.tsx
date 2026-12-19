import { Children, Fragment, isValidElement, type FC, type ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, Info } from '@/components/ui/Icon/Icon'
import { SectionReveal } from '@/components/ui/SectionReveal/SectionReveal'
import styles from './CaseRichSection.module.css'

interface CaseRichSectionProps {
  id: string
  /** Índice da seção (0-based) — par = dark, ímpar = light (mesma regra do CaseNav) */
  index: number
  /** Número exibido acima do título, ex.: "01" */
  number?: string
  title: string
  /** Frase-título da seção (h3) */
  heading: string
  children: ReactNode
  /** Conteúdo em largura estendida abaixo do texto (diagramas, figuras) */
  wide?: ReactNode
}

/**
 * CaseRichSection — variação do CaseTextSection para cases com narrativa mais longa.
 * Mesmo grid (título à esquerda · corpo à direita no desktop), mesmos temas,
 * mas aceita subtítulo, blocos livres e uma área "wide" para diagramas.
 */
export const CaseRichSection: FC<CaseRichSectionProps> = ({
  id,
  index,
  number,
  title,
  heading,
  children,
  wide,
}) => {
  const theme = index % 2 === 0 ? 'dark' : 'light'

  /* Cada bloco da área larga sobe ao entrar na tela (mesma microinteração do resto do site) */
  const wideItems = Children.toArray(
    isValidElement<{ children?: ReactNode }>(wide) && wide.type === Fragment
      ? wide.props.children
      : wide
  )

  return (
    <section
      id={id}
      className={`${styles.CaseRichSection} ${styles[`CaseRichSection--${theme}`]}`}
      data-header-theme={theme}
      aria-labelledby={`${id}-title`}
    >
      <div className={styles.CaseRichSection__Inner}>
        <SectionReveal className={styles.CaseRichSection__Grid}>
          <div className={styles.CaseRichSection__TitleCol}>
            {number && <span className={styles.CaseRichSection__Number}>{number}</span>}
            <h2 id={`${id}-title`} className={styles.CaseRichSection__Title}>
              {title}
            </h2>
          </div>

          <div className={styles.CaseRichSection__BodyCol}>
            <h3 className={styles.CaseRichSection__Heading}>{heading}</h3>
            <div className={styles.CaseRichSection__Body}>{children}</div>
          </div>
        </SectionReveal>

        {wide && (
          <div className={styles.CaseRichSection__Wide}>
            {wideItems.map((item, i) => (
              <SectionReveal key={i}>{item}</SectionReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

/* ─── Blocos de conteúdo ─── */

export const RichP: FC<{ children: ReactNode; strong?: boolean }> = ({ children, strong }) => (
  <p className={`${styles.CaseRichSection__Paragraph} ${strong ? styles['CaseRichSection__Paragraph--strong'] : ''}`}>
    {children}
  </p>
)

/** Nota de rodapé — tipografia menor, para fonte ou método de um dado */
export const RichNote: FC<{ children: ReactNode }> = ({ children }) => (
  <p className={styles.CaseRichSection__Note}>{children}</p>
)

/** Link de texto com seta — leva a outro case ou seção */
export const RichLink: FC<{ href: string; children: ReactNode }> = ({ href, children }) => (
  <Link href={href} className={styles.CaseRichSection__Link}>
    {children}
    <ArrowRight size={16} aria-hidden="true" />
  </Link>
)

export const RichSub: FC<{ children: ReactNode }> = ({ children }) => (
  <h4 className={styles.CaseRichSection__Sub}>{children}</h4>
)

export const RichList: FC<{ items: { label?: string; text: string }[] }> = ({ items }) => (
  <ul className={styles.CaseRichSection__Items}>
    {items.map((item, i) => (
      <li key={i} className={styles.CaseRichSection__Item}>
        <span className={styles.CaseRichSection__ItemDot} aria-hidden="true" />
        <span>
          {item.label && <strong className={styles.CaseRichSection__ItemLabel}>{item.label}: </strong>}
          {item.text}
        </span>
      </li>
    ))}
  </ul>
)

/** Lista colapsável — só o título visível; clique expande o texto (details/summary nativo) */
export const RichAccordion: FC<{ items: { label: string; text: string }[] }> = ({ items }) => (
  <div className={styles.CaseRichSection__Accordion}>
    {items.map((item, i) => (
      <details key={i} className={styles.CaseRichSection__AccItem}>
        <summary className={styles.CaseRichSection__AccSummary}>
          <span className={styles.CaseRichSection__AccIndex} aria-hidden="true">
            {String(i + 1).padStart(2, '0')}
          </span>
          <span className={styles.CaseRichSection__AccTitle}>{item.label}</span>
          <span className={styles.CaseRichSection__AccIcon} aria-hidden="true" />
        </summary>
        <p className={styles.CaseRichSection__AccText}>
          {item.text.charAt(0).toUpperCase() + item.text.slice(1)}
        </p>
      </details>
    ))}
  </div>
)

/** Cartões em grid — usado para frentes de estratégia e comparativos */
export interface RichCardItem {
  value?: string
  /** Complemento do valor (ex.: "de ajuste por alteração") — exibido logo abaixo dele */
  unit?: string
  /** Aceita <RichBrand> para nomes que não vão em caixa alta (ex.: "levva") */
  title?: ReactNode
  text: string
  highlight?: boolean
  icon?: ReactNode
  /** Etiqueta no canto superior direito (ex.: "Antes" / "Depois") */
  tag?: string
  /** Etiquetas abaixo do texto (ex.: áreas envolvidas) */
  chips?: string[]
  /** Aviso curto em destaque no pé do card (ex.: ressalva sobre um resultado) */
  notice?: string
}

export const RichCards: FC<{
  items: RichCardItem[]
  columns?: 2 | 3 | 4
}> = ({ items, columns = 3 }) => (
  <ul
    className={`${styles.CaseRichSection__Cards} ${styles[`CaseRichSection__Cards--${columns}`]} ${
      items.some((c) => c.tag) ? styles['CaseRichSection__Cards--compare'] : ''
    }`}
  >
    {items.map((c, i) => {
      const cls = `${styles.CaseRichSection__Card} ${c.highlight ? styles['CaseRichSection__Card--highlight'] : ''}`

      /* Card comparativo (com tag): título + tag · número + complemento · texto */
      if (c.tag) {
        return (
          <li key={i} className={`${cls} ${styles['CaseRichSection__Card--compare']}`}>
            <span className={styles.CaseRichSection__CompareHead}>
              <span className={styles.CaseRichSection__CardTitle}>{c.title}</span>
              <span
                className={`${styles.CaseRichSection__CardTag} ${c.highlight ? styles['CaseRichSection__CardTag--accent'] : ''}`}
              >
                {c.tag}
              </span>
            </span>
            {c.value && (
              <span className={styles.CaseRichSection__CompareMetric}>
                <span className={styles.CaseRichSection__CardValue}>{c.value}</span>
                {c.unit && <span className={styles.CaseRichSection__CardUnit}>{c.unit}</span>}
              </span>
            )}
            <span className={styles.CaseRichSection__CardText}>{c.text}</span>
          </li>
        )
      }

      return (
        <li key={i} className={cls}>
          {c.icon && <span className={styles.CaseRichSection__CardIcon} aria-hidden="true">{c.icon}</span>}
          {c.value && <span className={styles.CaseRichSection__CardValue}>{c.value}</span>}
          {c.title && <span className={styles.CaseRichSection__CardTitle}>{c.title}</span>}
          <span className={styles.CaseRichSection__CardText}>{c.text}</span>
          {c.chips && (
            <span className={styles.CaseRichSection__CardChips}>
              {c.chips.map((chip) => (
                <span key={chip} className={styles.CaseRichSection__CardChip}>{chip}</span>
              ))}
            </span>
          )}
          {c.notice && (
            <span className={styles.CaseRichSection__CardNotice}>
              <Info size={16} aria-hidden="true" />
              <span>{c.notice}</span>
            </span>
          )}
        </li>
      )
    })}
  </ul>
)

/** Nome de marca escrito como é (ex.: "levva"), sem a caixa alta dos títulos */
export const RichBrand: FC<{ children: ReactNode }> = ({ children }) => (
  <span className={styles.CaseRichSection__Brand}>{children}</span>
)

/** Quebra de linha só no desktop — evita viúvas em títulos curtos */
export const RichDesktopBreak: FC = () => <br className={styles.CaseRichSection__DesktopBreak} />

/**
 * Banner de destaque — mesma anatomia dos cards (ícone, título, texto),
 * em largura total e com fundo de acento, para marcar uma resposta/insight.
 */
export const RichBanner: FC<{
  /** Aceita <RichDesktopBreak /> para controlar a quebra de linha no desktop */
  title: ReactNode
  text: string
  icon?: ReactNode
  label?: string
  /** Link opcional abaixo do texto */
  link?: { href: string; label: string }
}> = ({ title, text, icon, label, link }) => (
  <div className={styles.CaseRichSection__Banner}>
    <div className={styles.CaseRichSection__BannerHead}>
      {icon && <span className={styles.CaseRichSection__CardIcon} aria-hidden="true">{icon}</span>}
      {label && <span className={styles.CaseRichSection__BannerLabel}>{label}</span>}
      <span className={styles.CaseRichSection__BannerTitle}>{title}</span>
    </div>
    {link ? (
      <div className={styles.CaseRichSection__BannerBody}>
        <p className={styles.CaseRichSection__BannerText}>{text}</p>
        <RichLink href={link.href}>{link.label}</RichLink>
      </div>
    ) : (
      <p className={styles.CaseRichSection__BannerText}>{text}</p>
    )}
  </div>
)

/** Título de grupo dentro da área larga — separa blocos de cards */
export const RichGroupTitle: FC<{ title: string; text?: string }> = ({ title, text }) => (
  <div className={styles.CaseRichSection__Group}>
    <h4 className={styles.CaseRichSection__GroupTitle}>{title}</h4>
    {text && <p className={styles.CaseRichSection__GroupText}>{text}</p>}
  </div>
)
