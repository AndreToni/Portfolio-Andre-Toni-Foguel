import type { Metadata } from 'next'
import { SHARE_IMAGE } from '@/content/share'
import {
  Eye,
  HardHat,
  LayoutDashboard,
  Lightbulb,
  Palette,
  RotateCcw,
  Tablet,
  Target,
  Timer,
  Users,
  Volume2,
  Cog,
} from '@/components/ui/Icon/Icon'
import { CaseHero } from '@/components/sections/case/CaseHero/CaseHero'
import { CaseRichSection, RichCards, RichBanner, RichP } from '@/components/sections/case/CaseRichSection/CaseRichSection'
import { CaseExplore } from '@/components/sections/case/CaseExplore/CaseExplore'
import { BalqPrototype } from '@/components/sections/case/balq/BalqPrototype'
import { CaseNav } from '@/components/ui/CaseNav/CaseNav'
import { BannerSection } from '@/components/sections/BannerSection/BannerSection'
import {
  BALQ_CONSTRAINTS,
  BALQ_DECISIONS,
  BALQ_HERO,
  BALQ_LEARNINGS,
  BALQ_NAV,
  BALQ_METRICS,
  BALQ_PERSONAS,
  BALQ_SLUG,
} from '@/content/balq'

export const metadata: Metadata = {
  title: BALQ_HERO.title,
  description: BALQ_HERO.subtitle,
  openGraph: {
    title: `${BALQ_HERO.title} | Toni Foguel`,
    description: BALQ_HERO.subtitle,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BALQ_HERO.title} | Toni Foguel`,
    description: BALQ_HERO.subtitle,
    images: [SHARE_IMAGE],
  },
}

const CONSTRAINT_ICONS = [
  <Timer key="tempo" size={20} />,
  <Users key="usuarios" size={20} />,
  <Volume2 key="ambiente" size={20} />,
  <Eye key="cultura" size={20} />,
]
const PERSONA_ICONS = [<HardHat key="operador" size={20} />, <LayoutDashboard key="gestor" size={20} />]
const DECISION_ICONS = [<Tablet key="tela" size={20} />, <Palette key="cor" size={20} />, <Cog key="maquina" size={20} />]

/**
 * Case Balq — mesmo layout enxuto do case TARS (CaseRichSection + cards),
 * com a imagem de capa no hero e o protótipo navegável na Solução.
 */
export default function BalqCasePage() {
  return (
    <>
      <CaseNav items={BALQ_NAV} />

      <CaseHero data={BALQ_HERO} />

      <CaseRichSection
        id="contexto"
        index={0}
        title="Contexto"
        heading="Um produto que cresceu mais rápido que a própria estrutura"
        wide={
          <RichBanner
            icon={<Target size={20} />}
            label="O desafio"
            title="Suportar múltiplos SKUs a tempo do pitch"
            text="Em uma negociação com a Braskem, surgiu a necessidade de produzir vários SKUs ao mesmo tempo em uma máquina. Sem isso, não haveria pitch."
          />
        }
      >
        <RichP>
          A Balq é um SaaS de gestão de pátio industrial, usado por fabricantes de peças plásticas.
        </RichP>
        <RichP>
          Em um ano de mercado, o produto cresceu guiado por demandas pontuais e acumulou
          inconsistências.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="problema"
        index={1}
        title="Problema"
        heading="Uma mudança estrutural, com pouco tempo e um contexto difícil de testar"
        wide={
          <RichCards
            columns={4}
            items={BALQ_CONSTRAINTS.map((c, i) => ({ ...c, icon: CONSTRAINT_ICONS[i] }))}
          />
        }
      >
        <RichP>
          O sistema não estava preparado para esse cenário, e a solução precisava funcionar no
          pátio da fábrica, não só no escritório.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="abordagem"
        index={2}
        title="Abordagem"
        heading="Priorizar o que sustentava o pitch e testar onde o produto era usado"
        wide={
          <RichCards
            columns={2}
            items={BALQ_PERSONAS.map((p, i) => ({ ...p, icon: PERSONA_ICONS[i] }))}
          />
        }
      >
        <RichP>
          Mapeamos as jornadas do operador e do gestor e priorizamos só os fluxos da nova lógica de
          SKUs.
        </RichP>
        <RichP>Para validar, estruturei testes de guerrilha no próprio pátio.</RichP>
      </CaseRichSection>

      <CaseRichSection
        id="solucao"
        index={3}
        title="Solução"
        heading="Uma tela por máquina, legível sem precisar ler"
        wide={
          <>
            <RichCards
              columns={3}
              items={BALQ_DECISIONS.map((d, i) => ({ ...d, icon: DECISION_ICONS[i], highlight: true }))}
            />
            <BalqPrototype />
          </>
        }
      >
        <RichP>
          A primeira versão garantia a função, mas os testes no pátio mostraram que ela ainda não
          funcionava para quem operava.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="impacto"
        index={4}
        title="Impacto"
        heading="Do pitch ao contrato enterprise"
        wide={
          <RichCards columns={3} items={BALQ_METRICS.map((m) => ({ ...m, highlight: true }))} />
        }
      >
        <RichP>A nova lógica de SKUs viabilizou o pitch, e o contrato com a Braskem foi fechado.</RichP>
      </CaseRichSection>

      <CaseRichSection
        id="evolucao"
        index={5}
        title="Evolução do projeto"
        heading="Uma mudança maior do que parecia"
      >
        <RichP>
          Subestimamos o impacto da mudança em status, relatórios e alertas.
        </RichP>
        <RichP>
          Priorizamos o essencial para o pitch e deixamos os refinamentos para as sprints
          seguintes.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="aprendizados"
        index={6}
        title="Aprendizados"
        heading="Usabilidade industrial se prova no chão de fábrica"
        wide={
          <RichCards
            columns={2}
            items={BALQ_LEARNINGS.map((l, i) => ({
              ...l,
              icon: i === 0 ? <Lightbulb size={20} /> : <RotateCcw size={20} />,
              highlight: true,
            }))}
          />
        }
      >
        {null}
      </CaseRichSection>

      <CaseExplore currentSlug={BALQ_SLUG} />

      <BannerSection hideLabel />
    </>
  )
}
