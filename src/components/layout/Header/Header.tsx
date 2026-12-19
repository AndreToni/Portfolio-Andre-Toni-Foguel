'use client'

/**
 * Requires:
 * - /public/brand/LogoDark.svg  (copy from /Desktop/Brand Portifólio/LogoDark.svg)
 * - /public/brand/LogoLight.svg (copy from /Desktop/Brand Portifólio/LogoLight.svg)
 */

import { type FC, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Navigation } from '../Navigation/Navigation'
import styles from './Header.module.css'

type HeaderTheme = 'dark' | 'light' | 'red'

export const Header: FC = () => {
  const [theme, setTheme] = useState<HeaderTheme>('red')
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  /*
   * Publica a altura real do header em --header-h (no <html>): a galeria fixa da
   * home desconta esse valor para centralizar o conteúdo no espaço visível.
   * A altura muda com a largura da tela (padding e tamanho da logo).
   */
  const headerRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = headerRef.current
    if (!el) return
    const publish = () =>
      document.documentElement.style.setProperty('--header-h', `${Math.round(el.offsetHeight)}px`)
    publish()
    const ro = new ResizeObserver(publish)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Detect scroll to apply backdrop
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  /*
   * Tema do header = tema da seção que está atrás dele agora. A cada scroll (no
   * máximo uma vez por frame) mede qual seção cobre a linha do meio do header.
   * As seções são buscadas de novo em cada medição, então funciona depois de
   * trocar de página (o header não remonta na navegação do Next).
   */
  useEffect(() => {
    let raf = 0

    const update = () => {
      raf = 0
      const probe = 32 // meio do header
      const sections = document.querySelectorAll<HTMLElement>('[data-header-theme]')
      let coverTop = -Infinity
      let coverTheme: HeaderTheme | null = null
      let passedTop = -Infinity
      let passedTheme: HeaderTheme | null = null

      for (const section of Array.from(sections)) {
        const { top, bottom } = section.getBoundingClientRect()
        const sectionTheme = section.getAttribute('data-header-theme') as HeaderTheme
        if (top <= probe && bottom > probe) {
          /* Seções aninhadas: vale a mais interna (a que começa mais abaixo) */
          if (top >= coverTop) {
            coverTop = top
            coverTheme = sectionTheme
          }
        } else if (bottom <= probe && top >= passedTop) {
          passedTop = top
          passedTheme = sectionTheme
        }
      }

      /* Sem seção marcada atrás do header, mantém o tema da última que passou */
      const next = coverTheme ?? passedTheme
      if (next) setTheme(next)
    }

    /*
     * Mede no próximo frame e mede de novo logo depois que o movimento para: o
     * GSAP solta a galeria fixa no mesmo frame do scroll, e sem a segunda medição
     * o header podia ficar com o tema da galeria.
     */
    let settle = 0
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update)
      window.clearTimeout(settle)
      settle = window.setTimeout(update, 150)
    }

    update()
    /* A página nova monta e restaura o scroll depois da troca de rota: mede de novo */
    const late = [100, 400, 1000].map((ms) => window.setTimeout(update, ms))
    /* Conteúdo trocado sem scroll (ex.: voltar para a home já no topo) também conta */
    const mutations = new MutationObserver(schedule)
    mutations.observe(document.body, { childList: true, subtree: true })

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(settle)
      late.forEach((t) => window.clearTimeout(t))
      mutations.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [pathname])

  const logoSrc =
    theme === 'light' ? '/brand/LogoDark.svg' : '/brand/LogoLight.svg'

  return (
    <header
      ref={headerRef}
      className={[
        styles.Header,
        styles[`Header--${theme}`],
        isScrolled ? styles['Header--scrolled'] : '',
      ]
        .filter(Boolean)
        .join(' ')}
      role="banner"
    >
      <div className={styles.Header__Inner}>
        <Link
          href="/"
          className={styles.Header__Logo}
          aria-label="Ir para o início — Toni Foguel"
        >
          <Image
            src={logoSrc}
            alt="Toni Foguel"
            width={389}
            height={87}
            priority
          />
        </Link>

        <Navigation theme={theme} />
      </div>
    </header>
  )
}
