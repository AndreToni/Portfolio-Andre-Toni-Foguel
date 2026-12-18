'use client'

/**
 * Mobile Sheet requires: npx shadcn@latest add sheet
 * Ícones: @/components/ui/Icon (estilo Sharp)
 */

import { type FC, useState, useCallback } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Menu, X } from '@/components/ui/Icon/Icon'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { CTAButton } from '@/components/ui/CTAButton/CTAButton'
import styles from './Navigation.module.css'

const NAV_LINKS = [
  { label: 'Trabalhos', href: '/#trabalhos' },
  { label: 'Áreas', href: '/#areas' },
  { label: 'Processo', href: '/#processo' },
  { label: 'Sobre', href: '/#sobre' },
] as const

interface NavigationProps {
  theme?: 'dark' | 'light' | 'red'
}

export const Navigation: FC<NavigationProps> = ({ theme = 'red' }) => {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  /* Scroll sem alterar URL — funciona na home e cross-page via sessionStorage */
  const handleSectionClick = useCallback((sectionId: string, closeSheet?: () => void) => {
    closeSheet?.()
    if (pathname === '/') {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      sessionStorage.setItem('scrollTo', sectionId)
      router.push('/')
    }
  }, [pathname, router])

  return (
    <nav className={styles.Navigation} aria-label="Navegação principal">

      {/* Desktop links */}
      <ul className={styles.Navigation__List} role="list">
        {NAV_LINKS.map((link) => {
          const sectionId = link.href.replace('/#', '')
          return (
            <li key={link.href}>
              <button
                type="button"
                aria-label={link.label}
                className={[
                  styles.Navigation__Link,
                  styles[`Navigation__Link--${theme}`],
                ].join(' ')}
                onClick={() => handleSectionClick(sectionId)}
              >
                <span className={styles.Navigation__LinkSlider} aria-hidden="true">
                  <span className={styles.Navigation__LinkText}>{link.label}</span>
                  <span className={styles.Navigation__LinkText}>{link.label}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      {/* Desktop CTA */}
      <div className={styles.Navigation__DesktopCTA}>
        <CTAButton
          label="Entrar em contato"
          href="https://wa.me/5515998365749?text=Ol%C3%A1%2C%20Andr%C3%A9!%20Espero%20que%20esteja%20bem.%20%0AEstou%20conduzindo%20uma%20oportunidade%20que%20pode%20se%20alinhar%20ao%20seu%20perfil%20e%20gostaria%20de%20trocar%20algumas%20ideias%20com%20voc%C3%AA."
          theme={theme === 'light' ? 'on-light' : theme === 'red' ? 'on-red' : 'on-dark'}
          external
          data-analytics="nav_cta_click"
        />
      </div>

      {/* Mobile trigger */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <button
            className={[
              styles.Navigation__MobileToggle,
              styles[`Navigation__MobileToggle--${theme}`],
            ].join(' ')}
            aria-label="Abrir menu de navegação"
            data-analytics="nav_mobile_open"
          >
            <Menu size={24} aria-hidden="true" />
          </button>
        </SheetTrigger>

        <SheetContent
          side="right"
          className={styles.Navigation__Sheet}
          aria-label="Menu de navegação"
        >
          <button
            className={styles.Navigation__SheetClose}
            onClick={() => setOpen(false)}
            aria-label="Fechar menu"
          >
            <X size={24} aria-hidden="true" />
          </button>

          <ul className={styles.Navigation__SheetList} role="list">
            {NAV_LINKS.map((link) => {
              const sectionId = link.href.replace('/#', '')
              return (
                <li key={link.href}>
                  <button
                    type="button"
                    className={styles.Navigation__SheetLink}
                    onClick={() => handleSectionClick(sectionId, () => setOpen(false))}
                  >
                    {link.label}
                  </button>
                </li>
              )
            })}
          </ul>

          <div className={styles.Navigation__SheetCTA}>
            <CTAButton
              label="Entrar em contato"
              href="https://wa.me/5515998365749?text=Ol%C3%A1%2C%20Andr%C3%A9!%20Espero%20que%20esteja%20bem.%20%0AEstou%20conduzindo%20uma%20oportunidade%20que%20pode%20se%20alinhar%20ao%20seu%20perfil%20e%20gostaria%20de%20trocar%20algumas%20ideias%20com%20voc%C3%AA."
              theme="on-dark"
              fullWidth
              external
              data-analytics="nav_mobile_cta_click"
            />
          </div>
        </SheetContent>
      </Sheet>
    </nav>
  )
}
