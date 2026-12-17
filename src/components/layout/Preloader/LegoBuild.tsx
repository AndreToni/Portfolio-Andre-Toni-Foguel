import { type CSSProperties, type FC } from 'react'
import styles from './Preloader.module.css'

/*
 * LegoBuild — tijolos de lego isométricos desenhados em código.
 * Cada peça tem pinos de verdade no topo e encaixa sobre os pinos da peça de baixo.
 *
 * Grade: gx vai para a direita-baixo, gy para a esquerda-baixo, gz para cima.
 * 1 unidade = distância entre dois pinos. Tijolo = 1,2 de altura; placa = 0,4.
 */

const U = 26 // pixels por unidade de grade
const COS = 0.866
const SIN = 0.5
const BRICK = 1.2
const PLATE = 0.4
const STUD_R = 0.3
const STUD_H = 0.18

type Shade = { top: string; left: string; right: string }

/*
 * Estilo flat: cores chapadas do sistema, três tons por peça (topo, lado esquerdo,
 * lado direito) com pouca diferença entre eles, sem contorno nem gradiente.
 * Cada peça tem uma cor própria, então vizinhas não se confundem.
 */
const COLORS: Record<string, Shade> = {
  plate: { top: '#4B2D66', left: '#3E2456', right: '#341D4A' },
  purple: { top: '#7B4AA0', left: '#6C3A8E', right: '#5E3080' },
  lilac: { top: '#D9C8E6', left: '#C7B0D9', right: '#B79DCC' },
  cream: { top: '#F9F7F4', left: '#E9E3DC', right: '#DCD4CB' },
  orange: { top: '#F08A55', left: '#E77843', right: '#D86A36' },
}

interface Piece {
  x: number
  y: number
  z: number
  w: number
  d: number
  h: number
  color: keyof typeof COLORS
}

/* Ordem de montagem: de baixo para cima, de trás para a frente */
const PIECES: Piece[] = [
  { x: 0, y: 0, z: 0, w: 4, d: 4, h: PLATE, color: 'plate' },
  { x: 0, y: 0, z: PLATE, w: 2, d: 4, h: BRICK, color: 'purple' },
  { x: 2, y: 2, z: PLATE, w: 2, d: 2, h: BRICK, color: 'lilac' },
  { x: 1, y: 0, z: PLATE + BRICK, w: 2, d: 4, h: BRICK, color: 'cream' },
  { x: 1, y: 1, z: PLATE + BRICK * 2, w: 2, d: 2, h: BRICK, color: 'orange' },
]

const iso = (gx: number, gy: number, gz: number) => ({
  x: (gx - gy) * U * COS,
  y: (gx + gy) * U * SIN - gz * U,
})

const poly = (pts: { x: number; y: number }[]) =>
  pts.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ')

/* Limites do desenho para o viewBox (inclui a altura dos pinos e uma folga) */
const ALL = PIECES.flatMap(({ x, y, z, w, d, h }) =>
  [
    [x, y],
    [x + w, y],
    [x + w, y + d],
    [x, y + d],
  ].flatMap(([a, b]) => [iso(a, b, z), iso(a, b, z + h + STUD_H)])
)
const PAD = 16
const MIN_X = Math.min(...ALL.map((p) => p.x)) - PAD
const MIN_Y = Math.min(...ALL.map((p) => p.y)) - PAD
const VIEW_W = Math.max(...ALL.map((p) => p.x)) - MIN_X + PAD
const VIEW_H = Math.max(...ALL.map((p) => p.y)) - MIN_Y + PAD

/*
 * Sombra projetada no chão: luz vindo de trás e de cima, então a sombra cai para a
 * frente. É a base da placa deslocada um pouco para a frente (gx e gy iguais); a
 * parte sob a placa fica coberta e aparece só a faixa que sai das bordas da frente.
 */
const { x: PX, y: PY, w: PW, d: PD } = PIECES[0]
const CAST_X = 0.45
const CAST_Y = 0.45
const SHADOW = [
  iso(PX + CAST_X, PY + CAST_Y, 0),
  iso(PX + PW + CAST_X, PY + CAST_Y, 0),
  iso(PX + PW + CAST_X, PY + PD + CAST_Y, 0),
  iso(PX + CAST_X, PY + PD + CAST_Y, 0),
]

/** Um tijolo: faces esquerda e direita, topo e os pinos (de trás para a frente) */
const Brick: FC<{ piece: Piece }> = ({ piece: { x, y, z, w, d, h, color } }) => {
  const c = COLORS[color]
  const top = z + h
  const studs: { cx: number; cy: number }[] = []
  for (let i = 0; i < w; i++) for (let j = 0; j < d; j++) studs.push({ cx: x + i + 0.5, cy: y + j + 0.5 })
  studs.sort((a, b) => a.cx + a.cy - (b.cx + b.cy))

  /* Círculo no plano do chão vira elipse na projeção isométrica */
  const rx = STUD_R * U * 1.2247
  const ry = STUD_R * U * 0.7071

  return (
    <>
      <polygon
        fill={c.left}
        points={poly([iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, top), iso(x, y + d, top)])}
      />
      <polygon
        fill={c.right}
        points={poly([iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, top), iso(x + w, y, top)])}
      />
      <polygon
        fill={c.top}
        points={poly([iso(x, y, top), iso(x + w, y, top), iso(x + w, y + d, top), iso(x, y + d, top)])}
      />
      {studs.map(({ cx, cy }) => {
        const base = iso(cx, cy, top)
        const head = iso(cx, cy, top + STUD_H)
        return (
          <g key={`${cx}-${cy}`}>
            {/* Pino flat: corpo num tom só e o topo na cor do topo da peça */}
            <ellipse cx={base.x} cy={base.y} rx={rx} ry={ry} fill={c.right} />
            <rect x={base.x - rx} y={head.y} width={rx * 2} height={base.y - head.y} fill={c.right} />
            <ellipse cx={head.x} cy={head.y} rx={rx} ry={ry} fill={c.top} />
          </g>
        )
      })}
    </>
  )
}

export const LegoBuild: FC = () => (
  <svg
    className={styles.Preloader__Lego}
    viewBox={`${MIN_X.toFixed(1)} ${MIN_Y.toFixed(1)} ${VIEW_W.toFixed(1)} ${VIEW_H.toFixed(1)}`}
    aria-hidden="true"
  >
    {/* Sombra: forte junto da peça e mais clara conforme se afasta; borda suave */}
    <defs>
      <linearGradient id="lego-shadow-fade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0.7" stopColor="#3A2052" stopOpacity="0.95" />
        <stop offset="1" stopColor="#3A2052" stopOpacity="0.15" />
      </linearGradient>
      <filter id="lego-shadow-soft" x="-10%" y="-10%" width="120%" height="120%">
        <feGaussianBlur stdDeviation="1.6" />
      </filter>
    </defs>
    <polygon
      className={styles.Preloader__Shadow}
      points={poly(SHADOW)}
      fill="url(#lego-shadow-fade)"
      filter="url(#lego-shadow-soft)"
    />
    {PIECES.map((piece, i) => (
      <g
        key={i}
        className={styles.Preloader__Piece}
        style={{ '--i': i, '--r': PIECES.length - 1 - i } as CSSProperties}
      >
        <Brick piece={piece} />
      </g>
    ))}
  </svg>
)
