'use client'

import { type FC, useEffect, useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { WORKS } from '@/content/works'
import { WorkCard } from '@/components/ui/WorkCard/WorkCard'
import { SectionReveal } from '@/components/ui/SectionReveal/SectionReveal'
import styles from './PortfolioSection.module.css'

gsap.registerPlugin(ScrollTrigger)
/* No celular a barra de endereço some/aparece ao rolar e muda a altura da tela:
   ignorar esse resize evita que o pin recalcule e dê saltos no meio do scroll */
ScrollTrigger.config({ ignoreMobileResize: true })

/* useLayoutEffect no navegador; useEffect no servidor (evita o aviso do SSR) */
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

/* Mesma condição do CSS que monta a faixa horizontal */
const HORIZONTAL_QUERY = '(min-height: 560px) and (prefers-reduced-motion: no-preference)'

/*
 * Espera as imagens já pedidas carregarem, com limite de tempo: as dos cards fora da
 * tela são lazy e só carregam quando entram, então esperar por todas travaria o setup.
 * As caixas das imagens têm proporção fixa, logo a largura não depende delas.
 */
const imagesReady = (root: HTMLElement, timeout = 1200) =>
  Promise.race([
    Promise.all(
      Array.from(root.querySelectorAll('img'))
        .filter((img) => !img.complete && img.loading !== 'lazy')
        .map(
          (img) =>
            new Promise<void>((resolve) => {
              img.addEventListener('load', () => resolve(), { once: true })
              img.addEventListener('error', () => resolve(), { once: true })
            })
        )
    ),
    new Promise<void>((resolve) => setTimeout(resolve, timeout)),
  ])

const nextFrame = () =>
  new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())))

export const PortfolioSection: FC = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    let cancelled = false
    const mm = gsap.matchMedia()

    const setup = async () => {
      /*
       * Checagens de segurança antes de medir: dois frames para o layout assentar,
       * fontes carregadas (mudam a largura dos textos) e imagens da faixa prontas.
       */
      await nextFrame()
      await document.fonts?.ready
      await imagesReady(track)
      if (cancelled) return

      mm.add(HORIZONTAL_QUERY, () => {
        /* Quanto a faixa precisa andar para o último card encostar na borda direita */
        const distance = () => Math.max(0, track.scrollWidth - section.clientWidth)
        if (distance() === 0) return

        gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
      })

      /* Recalcula tudo com as medidas finais, inclusive das seções abaixo */
      ScrollTrigger.refresh()
    }

    /* Se uma imagem carregar depois, remede (uma vez por frame, no máximo) */
    let raf = 0
    const onImageLoad = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => ScrollTrigger.refresh())
    }
    track.addEventListener('load', onImageLoad, true)

    setup()

    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      track.removeEventListener('load', onImageLoad, true)
      mm.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className={styles.PortfolioSection}
      data-header-theme="light"
      id="trabalhos"
      aria-label="Portfólio"
    >
      <div ref={trackRef} className={styles.PortfolioSection__Track}>

        <SectionReveal className={styles.PortfolioSection__Header}>
          <span className={styles.PortfolioSection__Label} aria-hidden="true">
            CASES SELECIONADOS
          </span>
          <h2 className={styles.PortfolioSection__Title}>
            {/* "geram impacto" sempre junto: evita "impacto" sozinho na última linha */}
            Trabalhos que geram{'\u00A0'}impacto
          </h2>
          <p className={styles.PortfolioSection__Description}>
            Uma seleção dos projetos que desenvolvi ao longo da minha trajetória no mercado:
            problemas reais, as decisões de design por trás de cada um e o impacto que
            geraram no negócio.
          </p>
        </SectionReveal>

        <div className={styles.PortfolioSection__Grid}>
          {WORKS.map((work, i) => (
            <SectionReveal
              key={work.id}
              delay={i * 120}
              className={styles.PortfolioSection__Item}
            >
              <WorkCard {...work} index={i} />
            </SectionReveal>
          ))}
        </div>

        {/* Fim da galeria: fora de card, como o bloco de abertura */}
        <SectionReveal className={styles.PortfolioSection__End}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/illustrations/fim-dos-projetos.svg"
            alt=""
            width={317}
            height={273}
            className={styles.PortfolioSection__EndArt}
          />
          <div className={styles.PortfolioSection__EndCopy}>
            <h3 className={styles.PortfolioSection__EndTitle}>Fim, por enquanto</h3>
            <p className={styles.PortfolioSection__EndText}>
              Esses são os projetos até o momento. Novos cases serão adicionados
              conforme o meu avanço profissional.
            </p>
          </div>
        </SectionReveal>

      </div>
    </section>
  )
}
