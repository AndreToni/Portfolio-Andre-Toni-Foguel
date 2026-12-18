'use client'

import { type FC, type ReactNode, useEffect, useId, useRef, useState } from 'react'
import { Check, ChevronDown, Layers, Monitor, Moon, Smartphone, Sun, Tablet } from '@/components/ui/Icon/Icon'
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
  screens?: Partial<Record<string, Partial<Record<PrototypeDevice, string>>>>
  /** Opções do seletor de módulo — padrão: módulos do TARS */
  modules?: readonly { id: string; label: string }[]
  /** Dispositivos disponíveis — padrão: desktop, tablet e mobile */
  devices?: PrototypeDevice[]
  /** Dispositivos por módulo, quando um módulo só existe em parte deles (ex.: app só mobile) */
  moduleDevices?: Partial<Record<string, PrototypeDevice[]>>
  /** Mostra o seletor de tema (light/dark) — padrão: sim */
  themes?: boolean
  /** Endereço exibido na barra do navegador */
  url?: string
  /** Nome do produto no título acessível do iframe */
  product?: string
  /** Largura de renderização por dispositivo (largura dos frames do Figma) */
  baseWidth?: Partial<Record<PrototypeDevice, number>>
  /** Aviso exibido no celular de quem visita */
  notice?: string
  /** Dispositivo aberto de início no desktop — padrão: desktop */
  defaultDevice?: PrototypeDevice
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
export const TarsPrototype: FC<TarsPrototypeProps> = ({
  screens = {},
  modules = PROTOTYPE_MODULES,
  devices: allDevices = ['desktop', 'tablet', 'mobile'],
  moduleDevices,
  themes = true,
  url = 'tars.goodstorage.com.br',
  product = 'TARS',
  baseWidth,
  notice = 'A interface foi pensada para desktop. Aqui você vê a versão mobile; para ver desktop e tablet, acesse pelo computador.',
  defaultDevice = 'desktop',
}) => {
  const [native, setNative] = useState<PrototypeDevice>('desktop')
  const [chosen, setChosen] = useState<PrototypeDevice>(defaultDevice)
  const [moduleId, setModuleId] = useState<string>(modules[0].id)
  const [theme, setTheme] = useState<PrototypeTheme>('light')
  const ThemeIcon = THEMES.find((t) => t.id === theme)!.Icon
  const moduleLabel = modules.find((m) => m.id === moduleId)!.label
  const devices = moduleDevices?.[moduleId] ?? allDevices
  /* Opções na ordem recebida em `devices` (ex.: mobile antes de desktop) */
  const deviceOptions = devices.map((id) => DEVICES.find((d) => d.id === id)!)
  const widths = { ...BASE_WIDTH, ...baseWidth }

  useEffect(() => {
    const update = () => setNative(deviceForWidth(window.innerWidth))
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const canSwitch = native === 'desktop' && deviceOptions.length > 1
  /* Sem versão para o dispositivo de quem visita, usa a menor disponível (ex.: tablet no celular) */
  const fallback = devices.includes(native) ? native : devices[devices.length - 1]
  /* No desktop, mantém a escolha se o módulo tiver esse dispositivo; senão, o primeiro dele */
  const device = native === 'desktop' ? (devices.includes(chosen) ? chosen : devices[0]) : fallback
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
            options={modules.map((m) => ({ id: m.id, label: m.label }))}
            onChange={setModuleId}
            align={!themes && !canSwitch ? 'end' : 'start'}
          />
          {themes && (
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
          )}
          {canSwitch && (
            <Select
              label="Dispositivo"
              icon={(() => {
                const D = DEVICES.find((d) => d.id === device)!
                return <D.Icon size={16} aria-hidden="true" />
              })()}
              value={device}
              options={deviceOptions.map(({ id, label, Icon }) => ({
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
        <span>{notice}</span>
      </p>

      <div className={styles.Proto__Stage}>
        <div className={`${styles.Device} ${styles[`Device--${device}`]}`}>
          {device === 'desktop' && (
            <div className={styles.Device__Bar} aria-hidden="true">
              <i /><i /><i />
              <span className={styles.Device__Url}>{url}</span>
            </div>
          )}

          <div className={styles.Device__Screen}>
            {device === 'mobile' && <StatusBar theme={theme} />}
            {src ? (
              <ScaledFrame
                key={`${moduleId}-${device}`}
                src={src}
                baseWidth={widths[device]}
                theme={theme}
                title={`Protótipo do ${product} — ${moduleLabel} (${device})`}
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
/** Barra de status de celular (hora, sinal, Wi-Fi, bateria), só decorativa */
const StatusBar: FC<{ theme: PrototypeTheme }> = ({ theme }) => (
  <div className={`${styles.StatusBar} ${theme === 'dark' ? styles['StatusBar--dark'] : ''}`} aria-hidden="true">
    <span className={styles.StatusBar__Time}>9:41</span>
    <span className={styles.StatusBar__Island} />
    <span className={styles.StatusBar__Icons}>
      <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor">
        <rect x="0" y="7" width="3" height="4" rx="0.8" />
        <rect x="4.5" y="5" width="3" height="6" rx="0.8" />
        <rect x="9" y="2.5" width="3" height="8.5" rx="0.8" />
        <rect x="13.5" y="0" width="3" height="11" rx="0.8" />
      </svg>
      <svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor">
        <path d="M7.5 2.3c2.1 0 4 .8 5.5 2.1l1.1-1.1A9.4 9.4 0 0 0 7.5.7 9.4 9.4 0 0 0 .9 3.3L2 4.4a7.8 7.8 0 0 1 5.5-2.1Z" />
        <path d="M7.5 5.4c1.2 0 2.3.4 3.2 1.2l1.1-1.1a6.3 6.3 0 0 0-8.6 0l1.1 1.1c.9-.8 2-1.2 3.2-1.2Z" />
        <path d="M7.5 8.4c.4 0 .8.2 1 .4L7.5 10.6 6.5 8.8c.2-.2.6-.4 1-.4Z" />
      </svg>
      <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
        <rect x="0.5" y="0.5" width="21" height="11" rx="3.2" stroke="currentColor" opacity="0.4" />
        <rect x="2" y="2" width="18" height="8" rx="2" fill="currentColor" />
        <path d="M23 4v4c.8-.3 1.3-1.1 1.3-2S23.8 4.3 23 4Z" fill="currentColor" opacity="0.4" />
      </svg>
    </span>
  </div>
)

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

export const Select: FC<{
  label: string
  icon?: ReactNode
  value: string
  options: SelectOption[]
  onChange: (id: string) => void
  align?: 'start' | 'end'
  /** Versão para superfícies claras */
  light?: boolean
}> = ({ label, icon, value, options, onChange, align = 'start', light = false }) => {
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
    <div ref={rootRef} className={`${styles.Select} ${light ? styles['Select--light'] : ''}`}>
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
