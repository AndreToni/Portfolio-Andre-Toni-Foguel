'use client'

import { type FC, type ReactNode, useEffect, useId, useRef, useState } from 'react'
import { Check, ChevronDown, Layers, Monitor, Moon, Smartphone, Sun, Tablet } from 'lucide-react'
import styles from './TarsPrototype.module.css'

export type PrototypeDevice = 'desktop' | 'tablet' | 'mobile'
export type PrototypeTheme = 'light' | 'dark'

/** Fluxos de módulo disponíveis no protótipo */
export const PROTOTYPE_MODULES = [
  { id: 'orcamento', label: 'Orçamentos' },
  { id: 'contratos', label: 'Contratos' },
  { id: 'locatario', label: 'Locatários' },
  { id: 'blacklist', label: 'Blacklist' },
  { id: 'parametros', label: 'Parâmetros de contrato' },
  { id: 'workflows', label: 'Workflows' },
] as const

export type PrototypeModule = (typeof PROTOTYPE_MODULES)[number]['id']

interface TarsPrototypeProps {
  /** URLs de embed (ex.: protótipo do Figma) por módulo e dispositivo. Sem URL, mostra um placeholder. */
  screens?: Partial<Record<PrototypeModule, Partial<Record<PrototypeDevice, string>>>>
}

/** Simulação de tema: o dark segue o layout escuro explorado no Figma */
const THEMES: { id: PrototypeTheme; label: string; Icon: typeof Monitor }[] = [
  { id: 'light', label: 'Light mode', Icon: Sun },
  { id: 'dark', label: 'Dark mode', Icon: Moon },
]

const DEVICES: { id: PrototypeDevice; label: string; Icon: typeof Monitor }[] = [
  { id: 'desktop', label: 'Desktop', Icon: Monitor },
  { id: 'tablet', label: 'Tablet', Icon: Tablet },
  { id: 'mobile', label: 'Mobile', Icon: Smartphone },
]

/** Dispositivo nativo da tela de quem visita */
const deviceForWidth = (w: number): PrototypeDevice =>
  w >= 1200 ? 'desktop' : w >= 768 ? 'tablet' : 'mobile'

/**
 * TarsPrototype — bloco de 100vh com o protótipo navegável da solução.
 * Desktop: moldura de desktop + chave para ver tablet e mobile.
 * Tablet e mobile: a moldura acompanha o dispositivo de quem visita (sem chave).
 */
export const TarsPrototype: FC<TarsPrototypeProps> = ({ screens = {} }) => {
  const [native, setNative] = useState<PrototypeDevice>('desktop')
  const [chosen, setChosen] = useState<PrototypeDevice>('desktop')
  const [moduleId, setModuleId] = useState<PrototypeModule>(PROTOTYPE_MODULES[0].id)
  const [theme, setTheme] = useState<PrototypeTheme>('light')
  const ThemeIcon = THEMES.find((t) => t.id === theme)!.Icon
  const moduleLabel = PROTOTYPE_MODULES.find((m) => m.id === moduleId)!.label

  useEffect(() => {
    const update = () => setNative(deviceForWidth(window.innerWidth))
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const canSwitch = native === 'desktop'
  const device = canSwitch ? chosen : native
  const src = screens[moduleId]?.[device]

  return (
    <figure className={styles.Proto}>
      <figcaption className={styles.Proto__Header}>
        <div className={styles.Proto__HeaderText}>
          <span className={styles.Proto__Label}>Protótipo navegável</span>
          <span className={styles.Proto__Title}>A solução na prática</span>
        </div>

        <div className={styles.Proto__Controls}>
          <Select
            label="Módulo"
            icon={<Layers size={16} aria-hidden="true" />}
            value={moduleId}
            options={PROTOTYPE_MODULES.map((m) => ({ id: m.id, label: m.label }))}
            onChange={(id) => setModuleId(id as PrototypeModule)}
          />
          <Select
            label="Tema"
            icon={<ThemeIcon size={16} aria-hidden="true" />}
            value={theme}
            options={THEMES.map(({ id, label, Icon }) => ({
              id,
              label,
              icon: <Icon size={16} aria-hidden="true" />,
            }))}
            onChange={(id) => setTheme(id as PrototypeTheme)}
            align={canSwitch ? 'start' : 'end'}
          />
          {canSwitch && (
            <Select
              label="Dispositivo"
              icon={(() => {
                const D = DEVICES.find((d) => d.id === chosen)!
                return <D.Icon size={16} aria-hidden="true" />
              })()}
              value={chosen}
              options={DEVICES.map(({ id, label, Icon }) => ({
                id,
                label,
                icon: <Icon size={16} aria-hidden="true" />,
              }))}
              onChange={(id) => setChosen(id as PrototypeDevice)}
              align="end"
            />
          )}
        </div>
      </figcaption>

      {/* Aviso só no mobile (via CSS): a interface foi desenhada para desktop */}
      <p className={styles.Proto__Notice} role="note">
        <Monitor size={16} aria-hidden="true" className={styles.Proto__NoticeIcon} />
        <span>
          A interface foi pensada para desktop. Aqui você vê a versão mobile; para ver desktop e tablet, acesse pelo computador.
        </span>
      </p>

      <div className={styles.Proto__Stage}>
        <div className={`${styles.Device} ${styles[`Device--${device}`]}`}>
          {device === 'desktop' && (
            <div className={styles.Device__Bar} aria-hidden="true">
              <i /><i /><i />
              <span className={styles.Device__Url}>tars.goodstorage.com.br</span>
            </div>
          )}

          <div className={styles.Device__Screen}>
            {src ? (
              <ScaledFrame
                key={`${moduleId}-${device}`}
                src={src}
                baseWidth={BASE_WIDTH[device]}
                theme={theme}
                title={`Protótipo do TARS — ${moduleLabel} (${device})`}
              />
            ) : (
              <Placeholder device={device} module={moduleLabel} />
            )}
          </div>
        </div>
      </div>
    </figure>
  )
}

/** Largura dos frames do Figma — o protótipo é renderizado nela e reduzido para caber na moldura */
const BASE_WIDTH: Record<PrototypeDevice, number> = { desktop: 1440, tablet: 744, mobile: 390 }

const ScaledFrame: FC<{ src: string; baseWidth: number; title: string; theme: PrototypeTheme }> = ({
  src,
  baseWidth,
  title,
  theme,
}) => {
  const boxRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLIFrameElement>(null)
  const [box, setBox] = useState({ w: 0, h: 0 })
  /* O tema inicial vai na URL; trocas seguintes chegam por mensagem, sem recarregar (o estado do protótipo se mantém) */
  const [initialTheme] = useState(theme)

  const themeRef = useRef(theme)
  const sendTheme = () =>
    frameRef.current?.contentWindow?.postMessage({ type: 'tars-theme', theme: themeRef.current }, window.location.origin)

  useEffect(() => {
    themeRef.current = theme
    sendTheme()
  }, [theme])

  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      setBox({ w: width, h: height })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const scale = box.w ? box.w / baseWidth : 1

  return (
    <div ref={boxRef} className={styles.Device__Fit}>
      {box.w > 0 && (
        <iframe
          ref={frameRef}
          className={styles.Device__Frame}
          src={`${src}${src.includes('?') ? '&' : '?'}theme=${initialTheme}`}
          title={title}
          onLoad={sendTheme}
          loading="lazy"
          style={{ width: baseWidth, height: box.h / scale, transform: `scale(${scale})` }}
        />
      )}
    </div>
  )
}

/** Tela provisória até o protótipo do Figma ser conectado */
const Placeholder: FC<{ device: PrototypeDevice; module: string }> = ({ device, module }) => (
  <div className={`${styles.Mock} ${styles[`Mock--${device}`]}`} aria-label="Protótipo em preparação">
    {device !== 'mobile' && (
      <div className={styles.Mock__Side} aria-hidden="true">
        <b />
        {Array.from({ length: 6 }, (_, i) => <i key={i} />)}
      </div>
    )}
    <div className={styles.Mock__Main}>
      <div className={styles.Mock__Top}>
        <span className={styles.Mock__Module}>{module}</span>
        <i aria-hidden="true" />
      </div>
      <div className={styles.Mock__Cards} aria-hidden="true">
        {Array.from({ length: device === 'mobile' ? 2 : 3 }, (_, i) => <i key={i} />)}
      </div>
      <div className={styles.Mock__Table} aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => <i key={i} />)}
      </div>
      <span className={styles.Mock__Note}>Protótipo navegável em preparação</span>
    </div>
  </div>
)

/** Seletor que expande as opções ao clicar (fecha com Esc, clique fora ou ao escolher) */
interface SelectOption {
  id: string
  label: string
  icon?: ReactNode
}

const Select: FC<{
  label: string
  icon?: ReactNode
  value: string
  options: SelectOption[]
  onChange: (id: string) => void
  align?: 'start' | 'end'
}> = ({ label, icon, value, options, onChange, align = 'start' }) => {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const listId = useId()
  const current = options.find((o) => o.id === value)

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        rootRef.current?.querySelector('button')?.focus()
      }
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    listRef.current?.querySelector<HTMLButtonElement>('[aria-selected="true"]')?.focus()
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  /* Setas ↑/↓ percorrem as opções */
  const onListKey = (e: React.KeyboardEvent<HTMLUListElement>) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    e.preventDefault()
    const items = Array.from(listRef.current?.querySelectorAll<HTMLButtonElement>('button') ?? [])
    const i = items.indexOf(document.activeElement as HTMLButtonElement)
    const next = e.key === 'ArrowDown' ? (i + 1) % items.length : (i - 1 + items.length) % items.length
    items[next]?.focus()
  }

  return (
    <div ref={rootRef} className={styles.Select}>
      <button
        type="button"
        className={styles.Select__Trigger}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
      >
        {icon}
        <span className={styles.Select__Text}>
          <span className={styles.Select__Label}>{label}</span>
          <span className={styles.Select__Value}>{current?.label}</span>
        </span>
        <ChevronDown size={16} aria-hidden="true" className={styles.Select__Chevron} />
      </button>

      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label={label}
          className={`${styles.Select__List} ${align === 'end' ? styles['Select__List--end'] : ''}`}
          onKeyDown={onListKey}
        >
          {options.map((o) => (
            <li key={o.id} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={o.id === value}
                className={styles.Select__Option}
                onClick={() => {
                  onChange(o.id)
                  setOpen(false)
                }}
              >
                {o.icon}
                <span>{o.label}</span>
                {o.id === value && <Check size={16} aria-hidden="true" className={styles.Select__Check} />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
