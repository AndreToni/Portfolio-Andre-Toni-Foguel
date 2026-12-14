'use client'

import { type FC, type CSSProperties, useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Maximize2, ZoomIn, ZoomOut } from 'lucide-react'
import { TARS_FLOW_NODES, TARS_FLOW_PHASES, type FlowNode } from '@/content/tars'
import styles from './TarsFigure.module.css'

type Pt = { x: number; y: number }
type Rect = { l: number; t: number; w: number; h: number }
type Side = 'l' | 'r' | 't' | 'b'
interface Edge { d: string; review: boolean; label?: string; lx?: number; ly?: number }
interface Layout {
  tops: Record<string, number>
  edges: Edge[]
  phaseH: Record<string, number>
  height: number
}

const CANVAS_W = 3250
const ZOOM_MIN = 0.25
const ZOOM_MAX = 1.5
const ZOOM_STEP = 0.25
const PHASE_PAD = 32

/* ─── Versão vertical (mobile) — fases em sequência, conexões como rótulos ─── */
interface VStep { id: string; label?: string; review?: boolean }
/** `enter`: rótulo da seta que chega nesta fase, vindo da fase anterior */
interface VPhase { phase: string; steps: VStep[]; loops?: string[]; enter?: string }

const VERTICAL: VPhase[] = [
  { phase: 'p1', steps: [{ id: 'fontes' }, { id: 'pesq' }] },
  { phase: 'p2', steps: [{ id: 'sitemap' }] },
  {
    phase: 'p3',
    steps: [
      { id: 'ponto' },
      { id: 'bench', label: 'Rota opcional · componente fora do DS' },
      { id: 'ref', label: 'Rota opcional · módulo existente' },
    ],
    loops: ['Referência a módulo existente → Benchmark, se precisar de componente novo'],
  },
  { phase: 'p4', steps: [{ id: 'wire' }] },
  { phase: 'p5', steps: [{ id: 'deploy' }] },
  {
    phase: 'p6',
    steps: [
      { id: 'v1' },
      { id: 'v2', label: 'Com alterações' },
      { id: 'v3', label: 'Impacto na história' },
      { id: 'v4', label: 'Impacto no wireframe' },
    ],
    loops: [
      'Alteração de wireframe → gera ajustes na história',
      'Alteração na história → versionar e publicar ajustes (volta ao Deploy)',
    ],
  },
  { phase: 'p7', enter: 'Aprovado', steps: [{ id: 'entrega' }] },
  { phase: 'p8', steps: [{ id: 'acomp' }] },
]

const nodeById = (id: string) => TARS_FLOW_NODES.find((n) => n.id === id)!

/** Conteúdo de um nó — compartilhado entre as versões horizontal e vertical */
const NodeBody: FC<{ n: FlowNode }> = ({ n }) => (
  <>
    <em className={styles.Flow__Tag}>{n.tag}</em>
    <b className={styles.Flow__NodeTitle}>{n.title}</b>
    <p className={styles.Flow__NodeText}>{n.text}</p>
    {n.chips && (
      <span className={styles.Chips}>
        {n.chips.map((c) => <span key={c} className={styles.Chip}>{c}</span>)}
      </span>
    )}
    {n.steps && (
      <ol className={styles.Flow__Steps}>
        {n.steps.map((s) => <li key={s}>{s}</li>)}
      </ol>
    )}
    {n.validates && (
      <div className={styles.Flow__Note}>
        <span className={styles.Flow__Ok}>O que valida:</span> {n.validates.ok}
        <br />
        <span className={styles.Flow__Ko}>Caso rodado:</span> {n.validates.ko}
      </div>
    )}
    {n.note && <div className={styles.Flow__Note}>{n.note}</div>}
    {n.extra && <p className={styles.Flow__NodeText}>{n.extra}</p>}
  </>
)

const phaseColor = (id: string) => TARS_FLOW_PHASES.find((p) => p.id === id)?.color ?? '#999'

/**
 * TarsProcessFlow — fluxo do processo de Design com IA (V4).
 * Nós posicionados em canvas absoluto; as conexões são calculadas
 * depois de medir a altura real de cada nó, então nada sobrepõe
 * mesmo com mudança de fonte.
 */
export const TarsProcessFlow: FC = () => {
  const nodeRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const [layout, setLayout] = useState<Layout | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const [zoom, setZoom] = useState(1)
  /* Centro visível (0–1) antes de mudar o zoom, para manter o foco no mesmo ponto */
  const zoomAnchor = useRef<number | null>(null)

  const applyZoom = useCallback((next: number) => {
    const el = scrollRef.current
    if (el && el.scrollWidth > 0) {
      zoomAnchor.current = (el.scrollLeft + el.clientWidth / 2) / el.scrollWidth
    }
    setZoom(Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.round(next * 100) / 100)))
  }, [])

  const zoomIn = () => applyZoom((Math.floor(zoom / ZOOM_STEP + 1e-6) + 1) * ZOOM_STEP)
  const zoomOut = () => applyZoom((Math.ceil(zoom / ZOOM_STEP - 1e-6) - 1) * ZOOM_STEP)
  const zoomFit = () => {
    const el = scrollRef.current
    if (!el) return
    const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0
    applyZoom(Math.floor(((el.clientWidth - pad * 2) / CANVAS_W) * 100) / 100)
  }

  /* Depois do zoom: recentraliza no mesmo ponto e atualiza esmaecidos/setas */
  useEffect(() => {
    const el = scrollRef.current
    if (el && zoomAnchor.current !== null) {
      el.scrollLeft = zoomAnchor.current * el.scrollWidth - el.clientWidth / 2
      zoomAnchor.current = null
    }
  }, [zoom])
  const [edges, setEdges] = useState({ left: false, right: true })

  /* Estado das bordas — mostra esmaecido/setas só onde há mais conteúdo */
  const updateEdges = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setEdges({
      left: el.scrollLeft > 4,
      right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    })
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    updateEdges()
    el.addEventListener('scroll', updateEdges, { passive: true })
    window.addEventListener('resize', updateEdges)
    return () => {
      el.removeEventListener('scroll', updateEdges)
      window.removeEventListener('resize', updateEdges)
    }
  }, [updateEdges, layout, zoom])

  /* Arrastar para mover (mouse). No touch, a rolagem nativa já move com o dedo. */
  const drag = useRef<{ x: number; y: number; left: number; top: number; id: number } | null>(null)
  const [dragging, setDragging] = useState(false)

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    const el = scrollRef.current
    if (!el) return
    drag.current = { x: e.clientX, y: e.clientY, left: el.scrollLeft, top: el.scrollTop, id: e.pointerId }
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    const el = scrollRef.current
    if (!d || !el) return
    const dx = e.clientX - d.x
    const dy = e.clientY - d.y
    if (!dragging) {
      if (Math.abs(dx) + Math.abs(dy) < 4) return
      setDragging(true)
      el.setPointerCapture(d.id)
    }
    el.scrollLeft = d.left - dx
    el.scrollTop = d.top - dy
  }

  const endDrag = () => {
    const d = drag.current
    if (d && scrollRef.current?.hasPointerCapture(d.id)) scrollRef.current.releasePointerCapture(d.id)
    drag.current = null
    setDragging(false)
  }

  /* Navega etapa a etapa: alinha o início da próxima/anterior fase à borda esquerda */
  const step = (dir: 1 | -1) => {
    const el = scrollRef.current
    if (!el) return
    const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0
    const starts = TARS_FLOW_PHASES.map((p) => (p.x - 16) * zoom + pad)
    const cur = el.scrollLeft
    const target =
      dir === 1
        ? starts.find((x) => x > cur + 40) ?? el.scrollWidth
        : [...starts].reverse().find((x) => x < cur - 40) ?? 0
    el.scrollTo({ left: target, behavior: 'smooth' })
  }

  const compute = useCallback(() => {
    const heights: Record<string, number> = {}
    for (const n of TARS_FLOW_NODES) heights[n.id] = nodeRefs.current[n.id]?.offsetHeight ?? 0

    /* 1. Topos — relativos (below / alignWith) ou absolutos */
    const tops: Record<string, number> = {}
    for (const n of TARS_FLOW_NODES) {
      if (n.below) tops[n.id] = tops[n.below] + heights[n.below] + (n.gap ?? 80)
      else if (n.alignWith) tops[n.id] = tops[n.alignWith]
      else tops[n.id] = n.y
    }

    const R = (id: string): Rect => {
      const n = TARS_FLOW_NODES.find((x) => x.id === id)!
      return { l: n.x, t: tops[id], w: n.w, h: heights[id] }
    }
    const pt = (id: string, s: Side, o?: number): Pt => {
      const r = R(id)
      if (s === 'r') return { x: r.l + r.w, y: r.t + (o ?? r.h / 2) }
      if (s === 'l') return { x: r.l, y: r.t + (o ?? r.h / 2) }
      if (s === 't') return { x: r.l + (o ?? r.w / 2), y: r.t }
      return { x: r.l + (o ?? r.w / 2), y: r.t + r.h }
    }

    /* 2. Conexões */
    const bus = pt('wire', 'l', 0).x - 22
    const rail = pt('ponto', 'l', 0).x - 16
    const a1 = pt('ponto', 'b', 24)
    const bnL = pt('bench', 'l', 40), rfL = pt('ref', 'l', 40)
    const bnR = pt('bench', 'r', 40), rfR = pt('ref', 'r', 40)
    const wL = pt('wire', 'l', 40)
    const yb = Math.max(R('v3').t + R('v3').h, R('v4').t + R('v4').h) + 40
    const v4b = pt('v4', 'b'), v3b = pt('v3', 'b'), v2r = pt('v2', 'r', 40)
    const v4t = pt('v4', 't'), v3l = pt('v3', 'l', 40), dpb = pt('deploy', 'b')

    const raw: { p: Pt[]; rv?: boolean; lab?: string }[] = [
      { p: [pt('fontes', 'r', 40), pt('pesq', 'l', 40)] },
      { p: [pt('pesq', 'r', 40), pt('sitemap', 'l', 40)] },
      { p: [pt('sitemap', 'r', 40), pt('ponto', 'l', 40)] },
      { p: [pt('ponto', 'r', 40), wL] },
      { p: [a1, { x: a1.x, y: a1.y + 16 }, { x: rail, y: a1.y + 16 }, { x: rail, y: bnL.y }, bnL] },
      { p: [a1, { x: a1.x, y: a1.y + 16 }, { x: rail, y: a1.y + 16 }, { x: rail, y: rfL.y }, rfL] },
      { p: [pt('ref', 't'), pt('bench', 'b')], rv: true, lab: 'Se precisar de componente novo' },
      { p: [bnR, { x: bus, y: bnR.y }, { x: bus, y: wL.y }, wL] },
      { p: [rfR, { x: bus, y: rfR.y }, { x: bus, y: wL.y }, wL] },
      { p: [pt('wire', 'r', 40), pt('deploy', 'l', 40)] },
      { p: [pt('deploy', 'r', 40), pt('v1', 'l', 40)] },
      { p: [pt('v1', 'r', 40), pt('entrega', 'l', 40)], lab: 'Aprovado' },
      { p: [pt('v1', 'b'), pt('v2', 't')], lab: 'Com alterações' },
      { p: [pt('v2', 'b'), pt('v3', 't')], lab: 'Impacto na história' },
      { p: [v2r, { x: v4t.x, y: v2r.y }, v4t], lab: 'Impacto no wireframe' },
      { p: [v4b, { x: v4b.x, y: yb }, { x: v3b.x, y: yb }, v3b], rv: true, lab: 'Gera ajustes na história' },
      { p: [v3l, { x: dpb.x, y: v3l.y }, dpb], rv: true, lab: 'Versionar e publicar ajustes' },
      { p: [pt('entrega', 'r', 40), pt('acomp', 'l', 40)] },
    ]

    const edges: Edge[] = raw.map((e) => {
      const d = e.p.map((q, i) => `${i ? 'L' : 'M'}${q.x} ${q.y}`).join(' ')
      let lx: number | undefined, ly: number | undefined
      if (e.lab) {
        let best = -1
        for (let i = 1; i < e.p.length; i++) {
          const a = e.p[i - 1], c = e.p[i]
          const len = Math.abs(a.x - c.x) + Math.abs(a.y - c.y)
          if (len >= best) { best = len; lx = (a.x + c.x) / 2; ly = (a.y + c.y) / 2 }
        }
      }
      return { d, review: !!e.rv, label: e.lab, lx, ly }
    })

    /* 3. Altura das faixas de fase */
    const phaseH: Record<string, number> = {}
    for (const ph of TARS_FLOW_PHASES) {
      const bottoms = TARS_FLOW_NODES.filter((n) => n.phase === ph.id).map((n) => tops[n.id] + heights[n.id])
      phaseH[ph.id] = Math.max(...bottoms) + PHASE_PAD
    }
    phaseH.p6 = Math.max(phaseH.p6, yb + PHASE_PAD)
    phaseH.p5 = Math.max(phaseH.p5, v3l.y + PHASE_PAD)
    const height = Math.max(...Object.values(phaseH)) + 8

    setLayout({ tops, edges, phaseH, height })
  }, [])

  useEffect(() => {
    compute()
    document.fonts?.ready.then(compute)
    /* A versão horizontal fica oculta no mobile; recalcula ao voltar a aparecer */
    const mq = window.matchMedia('(min-width: 860px)')
    mq.addEventListener('change', compute)
    return () => mq.removeEventListener('change', compute)
  }, [compute])

  return (
    <figure className={`${styles.Figure} ${styles['Figure--bleed']} ${styles['Figure--light']}`}>
      <figcaption className={styles.Figure__Header}>
        <span className={styles.Figure__Title}>Design Process com IA</span>
        <span className={`${styles.Figure__Caption} ${styles['Flow--h']}`}>
          Do conhecimento do cliente à entrega de valor. Use o zoom e as setas, ou arraste o diagrama, para percorrer as etapas.
        </span>
        <span className={`${styles.Figure__Caption} ${styles['Flow--v']}`}>
          Do conhecimento do cliente à entrega de valor, etapa por etapa.
        </span>
        <span className={`${styles.Flow__Toolbar} ${styles['Flow--h']}`}>
          <span className={styles.Flow__Nav} role="group" aria-label="Zoom do diagrama">
            <button type="button" className={styles.Flow__NavButton} onClick={zoomOut} disabled={zoom <= ZOOM_MIN} aria-label="Diminuir zoom">
              <ZoomOut size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={`${styles.Flow__NavButton} ${styles['Flow__NavButton--value']}`}
              onClick={() => applyZoom(1)}
              aria-label="Restaurar zoom para 100%"
              title="Restaurar 100%"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button type="button" className={styles.Flow__NavButton} onClick={zoomIn} disabled={zoom >= ZOOM_MAX} aria-label="Aumentar zoom">
              <ZoomIn size={18} aria-hidden="true" />
            </button>
            <button type="button" className={styles.Flow__NavButton} onClick={zoomFit} aria-label="Ajustar à largura" title="Ver o fluxo inteiro">
              <Maximize2 size={16} aria-hidden="true" />
            </button>
          </span>
          <span className={styles.Flow__Nav} role="group" aria-label="Navegar entre etapas">
            <button type="button" className={styles.Flow__NavButton} onClick={() => step(-1)} disabled={!edges.left} aria-label="Etapa anterior">
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button type="button" className={styles.Flow__NavButton} onClick={() => step(1)} disabled={!edges.right} aria-label="Próxima etapa">
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </span>
        </span>
      </figcaption>

      <div
        className={`${styles.Flow__Viewport} ${styles['Flow--h']}`}
        data-fade-left={edges.left}
        data-fade-right={edges.right}
      >
      <div
        ref={scrollRef}
        className={styles.Flow__Scroll}
        data-dragging={dragging}
        tabIndex={0}
        aria-label="Fluxo do processo de Design com IA. Arraste para mover."
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
      >
        <div
          className={styles.Flow__Sizer}
          style={{ width: CANVAS_W * zoom, height: (layout?.height ?? 1000) * zoom }}
        >
        <div
          className={styles.Flow__Canvas}
          style={{
            width: CANVAS_W,
            height: layout?.height ?? 1000,
            visibility: layout ? 'visible' : 'hidden',
            transform: `scale(${zoom})`,
          }}
        >
          {TARS_FLOW_PHASES.map((ph) => (
            <div
              key={ph.id}
              className={styles.Flow__Phase}
              style={{ '--c': ph.color, left: ph.x, width: ph.w, height: layout?.phaseH[ph.id] ?? 400 } as CSSProperties}
            >
              <span>{ph.label}</span>
            </div>
          ))}

          <svg className={styles.Flow__Edges} aria-hidden="true">
            <defs>
              <marker id="tars-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
                <path d="M0 0L10 5L0 10z" className={styles.Flow__Arrow} />
              </marker>
              <marker id="tars-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
                <path d="M0 0L10 5L0 10z" className={styles['Flow__Arrow--review']} />
              </marker>
            </defs>
            {layout?.edges.map((e, i) => (
              <path
                key={i}
                d={e.d}
                className={e.review ? styles['Flow__Edge--review'] : styles.Flow__Edge}
                markerEnd={`url(#${e.review ? 'tars-ar' : 'tars-ah'})`}
              />
            ))}
          </svg>

          {TARS_FLOW_NODES.map((n) => (
            <div
              key={n.id}
              ref={(el) => { nodeRefs.current[n.id] = el }}
              className={styles.Flow__Node}
              style={{ '--c': phaseColor(n.phase), left: n.x, top: layout?.tops[n.id] ?? n.y, width: n.w } as CSSProperties}
            >
              <NodeBody n={n} />
            </div>
          ))}

          {layout?.edges.filter((e) => e.label).map((e, i) => (
            <span
              key={i}
              className={`${styles.Flow__Label} ${e.review ? styles['Flow__Label--review'] : ''}`}
              style={{ left: e.lx, top: e.ly }}
            >
              {e.label}
            </span>
          ))}
        </div>
        </div>
      </div>
      </div>

      {/* Versão vertical — telas estreitas */}
      <ol className={`${styles.VFlow} ${styles['Flow--v']}`} aria-label="Fluxo do processo de Design com IA">
        {VERTICAL.map((vp, pi) => {
          const ph = TARS_FLOW_PHASES.find((p) => p.id === vp.phase)!
          return (
            <li
              key={vp.phase}
              className={`${styles.VFlow__Phase} ${vp.enter ? styles['VFlow__Phase--enter'] : ''}`}
              style={{ '--c': ph.color } as CSSProperties}
            >
              <span className={styles.VFlow__PhaseLabel}>{ph.label}</span>
              <ol className={styles.VFlow__Steps}>
                {vp.steps.map((st, si) => (
                  <li key={st.id} className={styles.VFlow__Step}>
                    {(si > 0 || st.label) && (
                      <span className={styles.VFlow__Connector} aria-hidden={!st.label}>
                        {st.label && <span className={styles.VFlow__ConnectorLabel}>{st.label}</span>}
                      </span>
                    )}
                    <div className={`${styles.Flow__Node} ${styles.VFlow__Node}`}>
                      <NodeBody n={nodeById(st.id)} />
                    </div>
                  </li>
                ))}
              </ol>
              {vp.loops && (
                <ul className={styles.VFlow__Loops}>
                  {vp.loops.map((l) => (
                    <li key={l}><i className={`${styles.Flow__KeyLine} ${styles['Flow__KeyLine--review']}`} />{l}</li>
                  ))}
                </ul>
              )}
              {pi < VERTICAL.length - 1 && (() => {
                const label = VERTICAL[pi + 1].enter
                return (
                  <span className={`${styles.VFlow__Next} ${label ? styles['VFlow__Next--label'] : ''}`} aria-hidden={!label}>
                    {label && <span className={styles.VFlow__NextLabel}>{label}</span>}
                  </span>
                )
              })()}
            </li>
          )
        })}
      </ol>

      <p className={styles.Flow__Key}>
        <span><i className={styles.Flow__KeyLine} />Fluxo principal</span>
        <span><i className={`${styles.Flow__KeyLine} ${styles['Flow__KeyLine--review']}`} />Ciclo de revisão e retorno</span>
      </p>
    </figure>
  )
}
