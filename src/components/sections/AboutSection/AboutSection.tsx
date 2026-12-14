import { type FC } from 'react'
import Image from 'next/image'
import { ExternalLink } from 'lucide-react'
import { CTAButton } from '@/components/ui/CTAButton/CTAButton'
import { GhostButton } from '@/components/ui/GhostButton/GhostButton'
import { SectionReveal } from '@/components/ui/SectionReveal/SectionReveal'
import { Tag } from '@/components/ui/Tag/Tag'
import styles from './AboutSection.module.css'

const SKILLS = [
  'Figma',
  'UX Research',
  'Design System',
  'Prototipação',
  'Ciência da Computação',
  'B2B SaaS',
  'Discovery',
  'Handoff técnico',
] as const

export const AboutSection: FC = () => {
  return (
    <section
      className={styles.AboutSection}
      data-header-theme="dark"
      id="sobre"
      aria-label="Sobre Toni Fogue"
    >
      <div className={styles.AboutSection__Inner}>

        {/* Coluna esquerda — Foto */}
        <div className={styles.AboutSection__PhotoCol}>
          <div className={styles.AboutSection__PhotoWrap}>
            <Image
              src="/about-photo.webp"
              alt="Toni Foguel"
              fill
              sizes="(max-width: 860px) 100vw, 40vw"
              className={styles.AboutSection__Photo}
              priority
            />
          </div>

          <div className={styles.AboutSection__PhotoMeta}>
            <span className={styles.AboutSection__Name}>André Toni Foguel</span>
            <span className={styles.AboutSection__Role}>
              Design Engineer · Product Design
            </span>
          </div>
        </div>

        {/* Coluna direita — Manifesto */}
        <SectionReveal className={styles.AboutSection__Content}>
          <span className={styles.AboutSection__Label} aria-hidden="true">
            QUEM SOU EU
          </span>

          <h2 className={styles.AboutSection__Title}>
            Designer de produto,<br />não só de tela.
          </h2>

          <div className={styles.AboutSection__Manifesto}>
            <p>
              Sou Product Designer há mais de 5 anos, com foco em produtos digitais
              e sistemas complexos. Formado em Ciência da Computação, com MBA em
              Inovação Orientada à IA com Experiência do Usuário, trabalho com
              proximidade técnica e colaboro de forma eficiente com Produto e
              Engenharia.
            </p>
            <p>
              Atuei em contextos B2B, produtos regulados e ambientes
              institucionais, lidando com regras de negócio complexas,
              arquitetura da informação e design systems sob restrições reais de
              tempo, tecnologia e operação.
            </p>
            <p>
              Uso pesquisa, prototipação e validação para reduzir riscos e
              orientar decisões de produto, tratando o design como ferramenta
              estratégica, e não apenas como camada visual.
            </p>
          </div>

          <div className={styles.AboutSection__Tags} aria-label="Competências">
            {SKILLS.map((skill) => (
              <Tag key={skill} label={skill} theme="dark" />
            ))}
          </div>
        </SectionReveal>

        {/* Botões — após a foto no mobile, coluna do conteúdo no desktop */}
        <div className={styles.AboutSection__Action}>
          <GhostButton
            label="Ver LinkedIn"
            href="https://www.linkedin.com/in/andretonifoguel/"
            theme="on-dark"
            icon={<ExternalLink size={16} />}
            external
            data-analytics="about_linkedin_click"
          />
          <CTAButton
            label="Entrar em contato"
            href="https://wa.me/5515998365749?text=Ol%C3%A1%2C%20Andr%C3%A9!%20Espero%20que%20esteja%20bem.%20%0AEstou%20conduzindo%20uma%20oportunidade%20que%20pode%20se%20alinhar%20ao%20seu%20perfil%20e%20gostaria%20de%20trocar%20algumas%20ideias%20com%20voc%C3%AA."
            theme="on-dark"
            external
            data-analytics="about_cta_click"
          />
        </div>

      </div>
    </section>
  )
}
