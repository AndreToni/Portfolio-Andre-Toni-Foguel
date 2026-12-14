'use client'

import { type FC, type CSSProperties, useState } from 'react'
import { TARS_AREAS, TARS_MODULES, type TarsArea } from '@/content/tars'
import styles from './TarsRequirementsMap.module.css'

const ALL = Object.keys(TARS_AREAS) as TarsArea[]

/**
 * TarsRequirementsMap — domínios e módulos do TARS, agrupados por área.
 * Tema claro (superfícies brancas sobre section-light), cor da área só como acento.
 * Filtro: "Todas" mostra tudo; clicar numa área a isola (e a abre).
 * Cada área é colapsável: o cabeçalho expande/recolhe os módulos.
 */
export const TarsRequirementsMap: FC = () => {
  const [active, setActive] = useState<TarsArea | 'all'>('all')
  const [open, setOpen] = useState<Set<TarsArea>>(() => new Set())
  const toggle = (k: TarsArea) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(k)) next.delete(k)
      else next.add(k)
      return next
    })
  const areas = active === 'all' ? ALL : [active]
  const [expanded, setExpanded] = useState(false)
  const totalCaps = TARS_MODULES.reduce((n, m) => n + m.capabilities.length, 0)

  return (
    <figure className={styles.Map}>
      <figcaption className={styles.Map__Header}>
        <div className={styles.Map__HeaderText}>
          <span className={styles.Map__Label}>Diagrama de requisitos</span>
          <span className={styles.Map__Title}>Domínios e módulos do TARS</span>
        </div>
        <dl className={styles.Map__Stats}>
          <div><dt>Áreas</dt><dd>{ALL.length}</dd></div>
          <div><dt>Módulos</dt><dd>{TARS_MODULES.length}</dd></div>
          <div><dt>Capacidades</dt><dd>{totalCaps}</dd></div>
        </dl>
        <button
          type="button"
          className={styles.Map__Toggle}
          aria-expanded={expanded}
          aria-controls="req-map-body"
          aria-label={expanded ? 'Recolher diagrama de requisitos' : 'Expandir diagrama de requisitos'}
          onClick={() => setExpanded((v) => !v)}
        >
          <span className={styles.Group__Icon} aria-hidden="true" />
        </button>
      </figcaption>

      <div id="req-map-body" className={styles.Group__Panel} data-open={expanded}>
        <div className={styles.Group__PanelInner}>

      <div className={styles.Filter} role="group" aria-label="Filtrar por área">
        <button
          type="button"
          className={styles.Filter__Button}
          aria-pressed={active === 'all'}
          onClick={() => setActive('all')}
        >
          Todas
        </button>
        {ALL.map((k) => (
          <button
            key={k}
            type="button"
            className={styles.Filter__Button}
            aria-pressed={active === k}
            style={{ '--c': TARS_AREAS[k].color } as CSSProperties}
            onClick={() => {
              setActive(k)
              setOpen((prev) => new Set(prev).add(k))
            }}
          >
            <i aria-hidden="true" />
            {TARS_AREAS[k].label}
          </button>
        ))}
      </div>

      <div className={styles.Groups}>
        {areas.map((k) => {
          const mods = TARS_MODULES.filter((m) => m.area === k)
          return (
            <section
              key={k}
              className={styles.Group}
              style={{ '--c': TARS_AREAS[k].color } as CSSProperties}
              aria-label={TARS_AREAS[k].label}
            >
              <h4 className={styles.Group__Heading}>
                <button
                  type="button"
                  className={styles.Group__Header}
                  aria-expanded={open.has(k)}
                  aria-controls={`req-${k}`}
                  onClick={() => toggle(k)}
                >
                  <i aria-hidden="true" />
                  <span className={styles.Group__Title}>{TARS_AREAS[k].label}</span>
                  <span className={styles.Group__Count}>
                    {mods.length} {mods.length === 1 ? 'módulo' : 'módulos'}
                  </span>
                  <span className={styles.Group__Icon} aria-hidden="true" />
                </button>
              </h4>

              <div id={`req-${k}`} className={styles.Group__Panel} data-open={open.has(k)}>
                <div className={styles.Group__PanelInner}>
                  <ul className={styles.Modules}>
                    {mods.map((m) => (
                      <li key={m.title} className={styles.Module}>
                        <span className={styles.Module__Title}>{m.title}</span>
                        <ul className={styles.Caps}>
                          {m.capabilities.map((c) => (
                            <li key={c} className={styles.Cap}>{c}</li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          )
        })}
      </div>
        </div>
      </div>
    </figure>
  )
}
