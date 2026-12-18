'use client'

import { useCallback, useEffect, useRef, useState, type FC, type ReactNode } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { Maximize2, Minus, Plus, RotateCcw, X } from '@/components/ui/Icon/Icon'
import styles from './ImageLightbox.module.css'

const MIN = 1
const MAX = 5
const STEP = 0.5

interface ImageLightboxProps {
  src: string
  alt: string
  /** A imagem exibida na página (gatilho do modal) */
  children: ReactNode
  className?: string
}

type Pt = { x: number; y: number }
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))

/**
 * ImageLightbox — envolve uma imagem; ao clicar, abre em modal tela cheia com zoom.
 * Zoom: botões +/−, roda do mouse, duplo clique e pinça (touch). Arrastar move a imagem ampliada.
 */
export const ImageLightbox: FC<ImageLightboxProps> = ({ src, alt, children, className }) => {
  const [open, setOpen] = useState(false)
  const [scale, setScale] = useState(1)
  const [pos, setPos] = useState<Pt>({ x: 0, y: 0 })
  const stageRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const pointers = useRef(new Map<number, Pt>())
  const gesture = useRef<{ dist: number; scale: number; last: Pt | null; moved: boolean }>({ dist: 0, scale: 1, last: null, moved: false })

  const reset = useCallback(() => { setScale(1); setPos({ x: 0, y: 0 }); gesture.current.moved = false }, [])

  /* Zoom mantendo o ponto sob o cursor parado (coordenadas relativas ao centro do palco) */
  const zoomTo = useCallback((next: number, at?: Pt) => {
    setScale((cur) => {
      const s = clamp(next, MIN, MAX)
      if (s === MIN) { setPos({ x: 0, y: 0 }); return s }
      const p = at ?? { x: 0, y: 0 }
      setPos((o) => ({ x: p.x - ((p.x - o.x) * s) / cur, y: p.y - ((p.y - o.y) * s) / cur }))
      return s
    })
  }, [])

  const local = (e: { clientX: number; clientY: number }): Pt => {
    const r = stageRef.current!.getBoundingClientRect()
    return { x: e.clientX - r.left - r.width / 2, y: e.clientY - r.top - r.height / 2 }
  }

  /* Roda do mouse precisa de listener não-passivo para impedir o scroll */
  useEffect(() => {
    const el = stageRef.current
    if (!open || !el) return
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      zoomTo(scale * Math.exp(-e.deltaY * 0.002), local(e))
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [open, scale, zoomTo])

  const onPointerDown = (e: React.PointerEvent) => {
    try { (e.currentTarget as Element).setPointerCapture(e.pointerId) } catch { /* ponteiro já liberado */ }
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    const pts = [...pointers.current.values()]
    gesture.current.moved = false
    if (pts.length === 2) {
      gesture.current.dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y)
      gesture.current.scale = scale
    }
    gesture.current.last = { x: e.clientX, y: e.clientY }
  }
  const onPointerMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    const pts = [...pointers.current.values()]
    if (pts.length === 2 && gesture.current.dist) {
      const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y)
      const mid = { clientX: (pts[0].x + pts[1].x) / 2, clientY: (pts[0].y + pts[1].y) / 2 }
      zoomTo((gesture.current.scale * d) / gesture.current.dist, local(mid))
      gesture.current.moved = true
      return
    }
    const last = gesture.current.last
    if (last && scale > 1) {
      setPos((o) => ({ x: o.x + e.clientX - last.x, y: o.y + e.clientY - last.y }))
      gesture.current.moved = true
    }
    gesture.current.last = { x: e.clientX, y: e.clientY }
  }
  const onPointerUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId)
    if (pointers.current.size < 2) gesture.current.dist = 0
    const rest = [...pointers.current.values()][0]
    gesture.current.last = rest ?? null
  }

  /* Clique fora da imagem (sem zoom) fecha o modal */
  const onBackdrop = (e: React.MouseEvent) => {
    if (scale !== 1 || gesture.current.moved || !imgRef.current) return
    const r = imgRef.current.getBoundingClientRect()
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom
    if (!inside) setOpen(false)
  }

  const onDoubleClick = (e: React.MouseEvent) => {
    if (scale > 1) reset()
    else zoomTo(2.5, local(e))
  }

  /* Teclado: + / − / 0 */
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === '+' || e.key === '=') { e.preventDefault(); zoomTo(scale + STEP) }
    else if (e.key === '-') { e.preventDefault(); zoomTo(scale - STEP) }
    else if (e.key === '0') { e.preventDefault(); reset() }
  }

  return (
    <Dialog.Root open={open} onOpenChange={(o) => { setOpen(o); if (!o) reset() }}>
      <Dialog.Trigger asChild>
        <button type="button" className={[styles.Trigger, className].filter(Boolean).join(' ')} aria-label={`Ampliar imagem: ${alt}`}>
          {children}
          <span className={styles.Trigger__Hint} aria-hidden="true"><Maximize2 size={16} />Ampliar</span>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.Overlay} />
        <Dialog.Content className={styles.Content} onKeyDown={onKeyDown} aria-describedby={undefined}>
          <Dialog.Title className={styles.SrOnly}>{alt}</Dialog.Title>

          <div
            ref={stageRef}
            className={`${styles.Stage} ${scale > 1 ? styles['Stage--zoomed'] : ''}`}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onDoubleClick={onDoubleClick}
            onClick={onBackdrop}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={imgRef}
              src={src}
              alt={alt}
              className={styles.Img}
              draggable={false}
              style={{ transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})` }}
            />
          </div>

          <div className={styles.Bar} role="toolbar" aria-label="Zoom">
            <button type="button" onClick={() => zoomTo(scale - STEP)} disabled={scale <= MIN} aria-label="Diminuir zoom"><Minus size={18} /></button>
            <span className={styles.Bar__Value} aria-live="polite">{Math.round(scale * 100)}%</span>
            <button type="button" onClick={() => zoomTo(scale + STEP)} disabled={scale >= MAX} aria-label="Aumentar zoom"><Plus size={18} /></button>
            <span className={styles.Bar__Sep} aria-hidden="true" />
            <button type="button" onClick={reset} disabled={scale === 1} aria-label="Restaurar tamanho"><RotateCcw size={18} /></button>
          </div>

          <Dialog.Close className={styles.Close} aria-label="Fechar"><X size={22} /></Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
