'use client'

/**
 * CardStack — pilha de cards em que o card do topo é arrastado para o lado e vai
 * para o fim da pilha. Adaptado do InteractiveCardStack (Framer Motion) para o
 * sistema do portfólio: cantos retos, rotações fixas (sem Math.random, que
 * quebraria a hidratação do SSR), arraste só na horizontal (no toque, o scroll
 * vertical da página continua livre). Clique e teclado também passam o card.
 */

import { type FC, type KeyboardEvent, type ReactNode, useRef, useState } from 'react'
import { animate, motion, useMotionValue, useTransform, useReducedMotion, type PanInfo } from 'framer-motion'
import styles from './CardStack.module.css'

export interface CardStackItem {
  id: string
  /** Nome lido por leitores de tela e no rótulo do card do topo */
  label: string
  content: ReactNode
}

interface CardStackProps {
  items: CardStackItem[]
  /** Distância (px) que o card precisa ser arrastado para ir para o fim da pilha */
  sensitivity?: number
  /** Velocidade (px/s) de um "peteleco" rápido que também envia o card */
  flickVelocity?: number
  className?: string
}

/* Inclinações fixas por posição na pilha: o mesmo resultado no servidor e no navegador */
const TILTS = [0, -3, 2.5, -1.5, 3, -2]

const SPRING = { type: 'spring' as const, stiffness: 260, damping: 24 }

interface StackCardProps {
  children: ReactNode
  label: string
  position: string
  depth: number
  isTop: boolean
  reduceMotion: boolean
  sensitivity: number
  flickVelocity: number
  onSendToBack: () => void
}

/*
 * Um card da pilha. O mesmo componente segue o card em todas as posições (a
 * chave é o id), então a ida para trás e a subida para o topo são animadas.
 * Só o card do topo arrasta, recebe foco e é lido por leitores de tela.
 */
const StackCard: FC<StackCardProps> = ({
  children,
  label,
  position,
  depth,
  isTop,
  reduceMotion,
  sensitivity,
  flickVelocity,
  onSendToBack,
}) => {
  const x = useMotionValue(0)
  const rotateY = useTransform(x, [-200, 200], [-18, 18])
  const rotateZ = useTransform(x, [-200, 200], [-6, 6])

  const handleDragEnd = (_e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const farEnough = Math.abs(info.offset.x) > sensitivity
    /* Peteleco rápido também vale, mas só com um mínimo de distância (evita toques acidentais) */
    const fastEnough = Math.abs(info.velocity.x) > flickVelocity && Math.abs(info.offset.x) > 40
    if (farEnough || fastEnough) onSendToBack()
  }

  /* Evita que cliques repetidos durante a animação pulem vários cards */
  const busy = useRef(false)
  /* Onde o ponteiro desceu: se ele andou, foi arraste, e o arraste já passa o card */
  const downX = useRef(0)

  const handleTap = (e: MouseEvent | TouchEvent | PointerEvent) => {
    const upX = 'clientX' in e ? e.clientX : e.changedTouches[0]?.clientX ?? downX.current
    if (Math.abs(upX - downX.current) > 6) return
    sendWithMotion()
  }

  /*
   * Clique ou teclado: o card sai um pouco para o lado, vai para o fim da pilha
   * e volta ao centro já atrás dos outros, como se fosse jogado para trás.
   */
  const sendWithMotion = async () => {
    if (busy.current) return
    if (reduceMotion) {
      onSendToBack()
      return
    }
    busy.current = true
    await animate(x, 180, { duration: 0.18, ease: 'easeIn' })
    onSendToBack()
    await animate(x, 0, SPRING)
    busy.current = false
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (['Enter', ' ', 'ArrowRight', 'ArrowLeft'].includes(e.key)) {
      e.preventDefault()
      sendWithMotion()
    }
  }

  return (
    <motion.div
      className={[styles.CardStack__Drag, isTop ? styles['CardStack__Drag--top'] : '']
        .filter(Boolean)
        .join(' ')}
      style={{ x, rotateY, rotateZ }}
      drag={isTop ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.7}
      dragSnapToOrigin
      onDragEnd={handleDragEnd}
      onPointerDown={(e) => {
        downX.current = e.clientX
      }}
      onTap={isTop ? handleTap : undefined}
      aria-hidden={isTop ? undefined : true}
      {...(isTop
        ? {
            role: 'button',
            tabIndex: 0,
            'aria-roledescription': 'card arrastável',
            'aria-label': `${label}, ${position}. Clique, arraste ou pressione Enter para ver a próxima etapa.`,
            onKeyDown: handleKeyDown,
          }
        : {})}
    >
      <motion.div
        className={styles.CardStack__Card}
        initial={false}
        animate={{
          rotateZ: reduceMotion ? 0 : TILTS[depth % TILTS.length],
          scale: 1 - depth * 0.04,
          y: depth * -14,
        }}
        transition={reduceMotion ? { duration: 0 } : SPRING}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

export const CardStack: FC<CardStackProps> = ({
  items,
  sensitivity = 100,
  flickVelocity = 600,
  className,
}) => {
  /* Ordem da pilha: o último do array é o card do topo */
  const [stack, setStack] = useState(() => [...items].reverse())
  const reduceMotion = useReducedMotion() ?? false

  const sendToBack = () =>
    setStack((prev) => {
      const next = [...prev]
      const top = next.pop()
      if (top) next.unshift(top)
      return next
    })

  const total = stack.length

  return (
    <div
      className={[styles.CardStack, className].filter(Boolean).join(' ')}
      role="group"
      aria-roledescription="pilha de cards"
    >
      {stack.map((item, index) => {
        const depth = total - 1 - index
        return (
          <div key={item.id} className={styles.CardStack__Slot} style={{ zIndex: index }}>
            <StackCard
              label={item.label}
              position={`${items.findIndex((it) => it.id === item.id) + 1} de ${total}`}
              depth={depth}
              isTop={depth === 0}
              reduceMotion={reduceMotion}
              sensitivity={sensitivity}
              flickVelocity={flickVelocity}
              onSendToBack={sendToBack}
            >
              {item.content}
            </StackCard>
          </div>
        )
      })}
    </div>
  )
}
