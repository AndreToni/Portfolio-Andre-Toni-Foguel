import type { Metadata } from 'next'
import {
  LayoutTemplate,
  Link2,
  PenTool,
  Rocket,
  TriangleAlert,
  Unplug,
  UserRoundX,
  Workflow,
} from '@/components/ui/Icon/Icon'
import { SHARE_IMAGE } from '@/content/share'
import { CaseHero } from '@/components/sections/case/CaseHero/CaseHero'
import {
  CaseRichSection,
  RichBanner,
  RichCards,
  RichNote,
  RichP,
} from '@/components/sections/case/CaseRichSection/CaseRichSection'
import { CaseExplore } from '@/components/sections/case/CaseExplore/CaseExplore'
import { TarsProcessFlow } from '@/components/sections/case/tars/TarsProcessFlow'
import { CaseNav } from '@/components/ui/CaseNav/CaseNav'
import { BannerSection } from '@/components/sections/BannerSection/BannerSection'
import {
  DESIGN_IA_EVOLUTION,
  DESIGN_IA_HERO,
  DESIGN_IA_LEARNINGS,
  DESIGN_IA_METRICS,
  DESIGN_IA_NAV,
  DESIGN_IA_NEXT_STEP,
  DESIGN_IA_SLUG,
  DESIGN_IA_SOLUTION,
} from '@/content/designIA'

export const metadata: Metadata = {
  title: DESIGN_IA_HERO.title,
  description: DESIGN_IA_HERO.subtitle,
  openGraph: {
    title: `${DESIGN_IA_HERO.title} | Toni Foguel`,
    description: DESIGN_IA_HERO.subtitle,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${DESIGN_IA_HERO.title} | Toni Foguel`,
    description: DESIGN_IA_HERO.subtitle,
    images: [SHARE_IMAGE],
  },
}

const EVOLUTION_ICONS = [<TriangleAlert key="ds" size={20} />, <Unplug key="wire" size={20} />]
const SOLUTION_ICONS = [<LayoutTemplate key="wireframe" size={20} />, <PenTool key="figma" size={20} />]
const LEARNING_ICONS = [<Workflow key="processo" size={20} />, <Link2 key="elo" size={20} />]

/**
 * Case "Do briefing ao Figma com IA supervisionada".
 * Mesmo padrão do case TARS: seções sem numeração, cores intercaladas
 * (par = preto, ímpar = branco) e o fluxo das 8 etapas vindo do case TARS.
 */
export default function DesignIACasePage() {
  return (
    <>
      <CaseNav items={DESIGN_IA_NAV} />

      <CaseHero data={DESIGN_IA_HERO} />

      <CaseRichSection
        id="contexto"
        index={0}
        title="Contexto"
        heading="Um projeto para testar até onde o Design com IA podia ir"
      >
        <RichP>
          No ERP de uma empresa de self-storage, eu era o único Product Designer, atuando entre
          Produto, Engenharia, QA e cliente.
        </RichP>
        <RichP>
          O projeto também tinha outro papel dentro da levva: ser o campo de testes para entender
          até onde a IA poderia entrar no processo de Design.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="problema"
        index={1}
        title="Problema"
        heading="O tempo ia para manter artefatos, não para decidir"
        wide={
          <RichBanner
            icon={<UserRoundX size={20} />}
            label="O risco"
            title="O contexto dependia de quem lembrava dele"
            text="A troca de Product Owner no meio do projeto deixou o risco mais claro: o contexto das decisões dependia de quem lembrava dele."
          />
        }
      >
        <RichP>
          Boa parte do esforço de Design era operacional: documentar, montar wireframes, atualizar
          telas e repassar mudanças para as histórias.
        </RichP>
        <RichP>
          Quando uma regra mudava, a história, o wireframe e o Figma saíam de sincronia, e as
          dúvidas apareciam no desenvolvimento e na homologação.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="abordagem"
        index={2}
        title="Abordagem"
        heading="A IA executa, o designer decide"
      >
        <RichP>
          Com as áreas de Operações e Produto, transformei o projeto em um laboratório para testar
          onde a IA podia contribuir em cada etapa do Double Diamond.
        </RichP>
        <RichP>
          A base foi um contexto central do projeto, organizado com a metodologia BMAD, com
          supervisão e critério de validação humanos em cada etapa.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="evolucao"
        index={3}
        title="Evolução"
        heading="O processo final nasceu dos erros do caminho"
        wide={
          <RichCards
            columns={2}
            items={DESIGN_IA_EVOLUTION.map((e, i) => ({ ...e, icon: EVOLUTION_ICONS[i] }))}
          />
        }
      >
        <RichP>
          O fluxo de hoje não foi o primeiro. Ele foi refinado módulo a módulo, à medida que as
          limitações apareciam.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="solucao"
        index={4}
        title="Solução"
        heading="Oito etapas, do conhecimento do cliente à entrega"
        wide={
          <>
            <RichCards
              columns={2}
              items={DESIGN_IA_SOLUTION.map((s, i) => ({
                ...s,
                icon: SOLUTION_ICONS[i],
                highlight: true,
              }))}
            />
            <TarsProcessFlow />
          </>
        }
      >
        <RichP>
          Com o wireframe ligado ao Design System dos devs, as pontas se conectaram. A IA passou a
          atuar em cada etapa com supervisão.
        </RichP>
        <RichP>
          Cada artefato passou a nascer do anterior: briefing, história, wireframe e Figma.
        </RichP>
        <RichP>
          Um contexto central do módulo garante que trocar de pessoa no projeto não signifique
          recomeçar do zero, e a IA compara wireframe e história para apontar divergências antes de
          qualquer tela final.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="resultado"
        index={5}
        title="Resultado"
        heading="Menos operação, mais decisão"
        wide={
          <>
            <RichCards
              columns={2}
              items={DESIGN_IA_METRICS.map((m) => ({ ...m, highlight: true }))}
            />
            <RichNote>
              Observado ao longo de 9 meses de projeto, comparando o processo antes e depois da
              mudança.
            </RichNote>
          </>
        }
      >
        <RichP>
          O tempo antes gasto em produzir e corrigir artefatos passou a ir para as decisões de
          produto. No fim, a IA passou a atuar do Discovery até a prototipação, com supervisão em
          cada etapa.
        </RichP>
        <RichP>
          O processo foi definido para este projeto e segue em uso nele. A estrutura, porém, pode
          ser adaptada a outros projetos no futuro.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="aprendizados"
        index={6}
        title="Aprendizados"
        heading="O que destravou o processo não foi a ferramenta"
        wide={
          <>
            <RichCards
              columns={2}
              items={DESIGN_IA_LEARNINGS.map((l, i) => ({
                ...l,
                icon: LEARNING_ICONS[i],
                highlight: true,
              }))}
            />
            <RichBanner
              icon={<Rocket size={20} />}
              label="Próximo passo"
              title={DESIGN_IA_NEXT_STEP.title}
              text={DESIGN_IA_NEXT_STEP.text}
            />
          </>
        }
      >
        <RichP>
          Foi ligar o wireframe ao Design System dos devs e dar à IA contexto, referências e
          critério de validação. Sem isso, ela só acelera o erro.
        </RichP>
      </CaseRichSection>

      <CaseExplore currentSlug={DESIGN_IA_SLUG} />

      <BannerSection hideLabel />
    </>
  )
}
