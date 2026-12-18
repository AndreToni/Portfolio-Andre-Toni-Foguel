'use client'

/**
 * Ícones: @/components/ui/Icon (estilo Sharp)
 */

import { type FC, useEffect } from 'react'
import { ExternalLink } from '@/components/ui/Icon/Icon'
import { CTAButton } from '@/components/ui/CTAButton/CTAButton'
import { GhostButton } from '@/components/ui/GhostButton/GhostButton'
import { ParticleCanvas } from '@/components/ui/ParticleCanvas/ParticleCanvas'
import { HeroScroll } from '@/components/ui/HeroScroll/HeroScroll'
import styles from './HeroSection.module.css'

export const HeroSection: FC = () => {
  /* Scroll cross-page: consome o alvo gravado em sessionStorage pela Navigation/Footer */
  useEffect(() => {
    const target = sessionStorage.getItem('scrollTo')
    if (!target) return
    sessionStorage.removeItem('scrollTo')
    setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 300)
  }, [])

  return (
    <section
      className={styles.HeroSection}
      data-header-theme="red"
      aria-label="Apresentação"
      id="inicio"
    >
      {/* Particle burst — z-index 0, behind content */}
      <ParticleCanvas id="hero-particles" />

      <div className={styles.HeroSection__Content}>

        <div className={styles.HeroSection__TitleGroup}>
          <span className={styles.HeroSection__Label} aria-hidden="true">
            Design Engineer · Product Design
          </span>
          <h1 className={styles.HeroSection__Title}>
            Product Designer orientado a negócio
          </h1>

          <p className={styles.HeroSection__Subtitle}>
            Atuo em produto B2B, SaaS, marketplaces, fintechs e plataformas digitais. Com experiência em discovery, UX research, design systems e liderança de iniciativas.
          </p>
        </div>

        <div className={styles.HeroSection__Actions}>
          <GhostButton
            label="Ver trabalhos"
            href="#trabalhos"
            theme="on-red"
            data-analytics="hero_works_click"
          />
          <CTAButton
            label="Entrar em contato"
            href="https://wa.me/5515998365749?text=Ol%C3%A1%2C%20Andr%C3%A9!%20Espero%20que%20esteja%20bem.%20%0AEstou%20conduzindo%20uma%20oportunidade%20que%20pode%20se%20alinhar%20ao%20seu%20perfil%20e%20gostaria%20de%20trocar%20algumas%20ideias%20com%20voc%C3%AA."
            theme="on-red"
            external
            data-analytics="hero_cta_click"
          />
        </div>
      </div>

      {/* Scroll indicator — desktop only */}
      <HeroScroll />

    </section>
  )
}
