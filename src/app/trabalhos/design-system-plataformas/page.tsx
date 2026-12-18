import type { Metadata } from 'next'
import { SHARE_IMAGE } from '@/content/share'
import {
  CalendarRange,
  CheckCircle2,
  Code2,
  Compass,
  Factory,
  Figma,
  Layers,
  LayoutGrid,
  Lightbulb,
  MousePointerClick,
  Bot,
  Warehouse,
  ShieldCheck,
} from '@/components/ui/Icon/Icon'
import { CaseHero } from '@/components/sections/case/CaseHero/CaseHero'
import {
  CaseRichSection,
  RichBanner,
  RichBrand,
  RichCards,
  RichList,
  RichNote,
  RichP,
} from '@/components/sections/case/CaseRichSection/CaseRichSection'
import { FigmaEmbed } from '@/components/sections/case/designSystem/FigmaEmbed'
import { CaseExplore } from '@/components/sections/case/CaseExplore/CaseExplore'
import { CaseNav } from '@/components/ui/CaseNav/CaseNav'
import { BannerSection } from '@/components/sections/BannerSection/BannerSection'
import {
  DS_EVOLUTION,
  DS_HERO,
  DS_LEARNINGS,
  DS_METRICS,
  DS_NAV,
  DS_PROBLEMS,
  DS_PROCESS,
  DS_SLUG,
  DS_SOLUTIONS,
} from '@/content/designSystem'

export const metadata: Metadata = {
  title: DS_HERO.title,
  description: DS_HERO.subtitle,
  openGraph: {
    title: `${DS_HERO.title} | Toni Foguel`,
    description: DS_HERO.subtitle,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${DS_HERO.title} | Toni Foguel`,
    description: DS_HERO.subtitle,
    images: [SHARE_IMAGE],
  },
}

const PROCESS_ICONS = [
  <CalendarRange key="sprint" size={20} />,
  <ShieldCheck key="governanca" size={20} />,
  <Figma key="figma" size={20} />,
]
const SOLUTION_ICONS = [
  <Layers key="tokens" size={20} />,
  <LayoutGrid key="cards" size={20} />,
  <MousePointerClick key="botoes" size={20} />,
  <Code2 key="codigo" size={20} />,
]
const EVOLUTION_ICONS = [
  <Factory key="balq" size={20} />,
  <Bot key="cogfy" size={20} />,
  <Warehouse key="levva" size={20} />,
]

/**
 * Case Design System — layout enxuto dos cases em destaque (CaseRichSection + cards).
 * Substitui a versão antiga renderizada por /trabalhos/[slug].
 */
export default function DesignSystemCasePage() {
  return (
    <>
      <CaseNav items={DS_NAV} />

      <CaseHero data={DS_HERO} />

      <CaseRichSection
        id="contexto"
        index={0}
        title="Contexto"
        heading="Cada produto reinventava os mesmos componentes"
        wide={
          <RichBanner
            icon={<Compass size={20} />}
            label="O desafio"
            title="Uma base para todos os produtos"
            text="Criar um sistema que servisse ao ecossistema da Prever e aos próximos clientes da Ferreri."
          />
        }
      >
        <RichP>
          A Ferreri é uma software house com produtos de naturezas e regras de negócio
          diferentes. O maior deles era o ecossistema da Prever: um hub que reunia vários
          produtos, como funerária, plano de saúde, venda de planos e benefícios.
        </RichP>
        <RichP>Sem uma base comum, cada tela nova recriava componentes que já existiam.</RichP>
      </CaseRichSection>

      <CaseRichSection
        id="problema"
        index={1}
        title="Problema"
        heading="O mesmo objetivo resolvido por múltiplos componentes"
      >
        <RichP>
          Componentes eram recriados com pequenas variações visuais, mesmo resolvendo os mesmos
          problemas:
        </RichP>
        <RichList items={DS_PROBLEMS} />
      </CaseRichSection>

      <CaseRichSection
        id="abordagem"
        index={2}
        title="Abordagem"
        heading="Evoluir o sistema sprint a sprint, sem parar o produto"
        wide={
          <RichCards
            columns={3}
            items={DS_PROCESS.map((p, i) => ({ ...p, icon: PROCESS_ICONS[i] }))}
          />
        }
      >
        <RichP>
          Não havia um time dedicado ao Design System. Como o designer mais experiente do time,
          conduzi a construção com mais dois designers, em paralelo às demandas dos produtos.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="solucao"
        index={3}
        title="Solução"
        heading="Um sistema modular, do token ao código"
        wide={
          <>
            <RichCards
              columns={2}
              items={DS_SOLUTIONS.map((s, i) => ({ ...s, icon: SOLUTION_ICONS[i], highlight: true }))}
            />
            <FigmaEmbed />
          </>
        }
      >
        <RichP>
          Nos primeiros quatro meses, construímos a base. Depois, os tokens foram aplicados nas
          telas existentes e os componentes, padronizados.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="impacto"
        index={4}
        title="Impacto"
        heading="Menos dúvidas, mais conversa sobre produto"
        wide={
          <>
            <RichCards columns={2} items={DS_METRICS.map((m) => ({ ...m, highlight: true }))} />
            <RichNote>
              Observado ao longo do projeto, comparando as dúvidas dos devs antes e depois do
              sistema.
            </RichNote>
          </>
        }
      >
        <RichP>
          Os devs passaram a procurar os designers só pontualmente, e as discussões saíram do
          comportamento das telas para as decisões de produto.
        </RichP>
        <RichP>
          O time de design cresceu para construir o sistema e, com ele consolidado, voltou a ser
          enxuto: cada designer passou a entregar mais em menos tempo.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="evolucao"
        index={5}
        title="Evolução do projeto"
        heading="Um método que foi além da Ferreri"
        wide={
          <RichCards
            columns={3}
            items={DS_EVOLUTION.map((e, i) => ({
              ...e,
              // "levva" fica sempre em minúsculas, mesmo no título em caixa alta
              title: e.title.endsWith('(levva)') ? (
                <>
                  {e.title.replace('(levva)', '(')}
                  <RichBrand>levva</RichBrand>)
                </>
              ) : (
                e.title
              ),
              icon: EVOLUTION_ICONS[i],
            }))}
          />
        }
      >
        <RichP>
          O sistema virou o padrão da Ferreri, usado nos clientes que vieram depois, e a forma de
          construí-lo seguiu comigo.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="aprendizados"
        index={6}
        title="Aprendizados"
        heading="Design System é produto, não biblioteca"
        wide={
          <RichCards
            columns={2}
            items={DS_LEARNINGS.map((l, i) => ({
              ...l,
              icon: i === 0 ? <Lightbulb size={20} /> : <CheckCircle2 size={20} />,
              highlight: true,
            }))}
          />
        }
      >
        <RichP>
          O sistema só se sustentou porque teve dono, ritual e conexão direta com o código.
        </RichP>
      </CaseRichSection>

      <CaseExplore currentSlug={DS_SLUG} />

      <BannerSection hideLabel />
    </>
  )
}
