import type { Metadata } from 'next'
import { SHARE_IMAGE } from '@/content/share'
import { CalendarClock, CircleCheck, Compass, FileSearch, Handshake, LayoutTemplate, Lightbulb, MessagesSquare, PenTool, RotateCcw, UserX } from 'lucide-react'
import { CaseHero } from '@/components/sections/case/CaseHero/CaseHero'
import {
  CaseRichSection,
  RichCards,
  RichBanner,
  RichNote,
  RichP,
} from '@/components/sections/case/CaseRichSection/CaseRichSection'
import { CaseExplore } from '@/components/sections/case/CaseExplore/CaseExplore'
import { TarsPrototype } from '@/components/sections/case/tars/TarsPrototype'
import { CaseNav } from '@/components/ui/CaseNav/CaseNav'
import { BannerSection } from '@/components/sections/BannerSection/BannerSection'
import { TARS_SLUG } from '@/content/tars'
import { DESIGN_IA_SLUG } from '@/content/designIA'
import {
  TARS_V2_FINDINGS,
  TARS_V2_HERO,
  TARS_V2_LEARNINGS,
  TARS_V2_METRICS,
  TARS_V2_APPROACH,
  TARS_V2_NAV,
  TARS_V2_PEOPLE,
  TARS_V2_TIMELINE,
} from '@/content/tarsV2'

export const metadata: Metadata = {
  title: TARS_V2_HERO.title,
  description: TARS_V2_HERO.subtitle,
  openGraph: {
    title: `${TARS_V2_HERO.title} | Toni Foguel`,
    description: TARS_V2_HERO.subtitle,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${TARS_V2_HERO.title} | Toni Foguel`,
    description: TARS_V2_HERO.subtitle,
    images: [SHARE_IMAGE],
  },
}

const APPROACH_ICONS = [
  <FileSearch key="desk" size={20} />,
  <MessagesSquare key="entrevistas" size={20} />,
  <Lightbulb key="brainstorm" size={20} />,
  <LayoutTemplate key="wireframe" size={20} />,
]

const PROTOTYPE_SCREENS = Object.fromEntries(
  ['workflows', 'contratos', 'orcamentos', 'locatarios', 'blacklist', 'parametros'].map((file) => {
    const id = file === 'orcamentos' ? 'orcamento' : file === 'locatarios' ? 'locatario' : file
    const url = `/prototypes/tars/${file}.html`
    return [id, { desktop: url, tablet: url, mobile: url }]
  })
)

/**
 * Case TARS — versão atual, enxuta, com menos seções e copy mais direto.
 * Mesmos componentes da página legado; o protótipo navegável é o mesmo.
 */
export default function TarsCasePage() {
  return (
    <>
      <CaseNav items={TARS_V2_NAV} />

      <CaseHero data={TARS_V2_HERO} />

      <CaseRichSection
        id="contexto"
        index={0}
        title="Contexto"
        heading="Um back-office que não acompanhava o crescimento"
        wide={
          <RichBanner
            icon={<Compass size={20} />}
            label="O desafio"
            title="Trocar de sistema sem que a operação sentisse"
            text="Fazer a transição de forma que todos os times envolvidos sentissem o mínimo possível a troca no dia a dia, inclusive áreas com baixa receptividade à mudança."
          />
        }
      >
        <RichP>
          Uma empresa de self-storage em expansão precisava de um back-office que acompanhasse o
          ritmo do negócio. O ERP de mercado que ela usava era difícil de operar e exigia
          onboarding para qualquer pessoa nova.
        </RichP>
        <RichP>
          Ele também já não permitia as personalizações necessárias para escalar. Até mudanças
          simples de cadastro precisavam ser feitas pelo TI direto no banco de dados.
        </RichP>
        <RichP>
          A decisão foi construir um ERP próprio. Mas entregar um sistema novo não bastava.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="problema"
        index={1}
        title="Problema"
        heading="Um briefing que não contava toda a história"
        wide={
          <RichCards
            columns={2}
            items={TARS_V2_PEOPLE.map((p, i) => ({
              ...p,
              icon: i === 0 ? <Handshake size={20} /> : <UserX size={20} />,
              highlight: i === 1,
            }))}
          />
        }
      >
        <RichP>
          Os módulos começaram a ser construídos a partir do briefing entregue no início do
          projeto, e esse material se provou insuficiente.
        </RichP>
        <RichP>
          Sem quem opera o sistema na mesa, regras de negócio e fluxos só eram discutidos com a
          tela já em alta fidelidade: cerca de 4 horas por ajuste e até seis rodadas de aprovação.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="abordagem"
        index={2}
        title="Abordagem"
        heading="Discutir regras no wireframe, não no Figma"
        wide={
          <>
            <RichCards
              columns={4}
              items={TARS_V2_APPROACH.map((a, i) => ({ ...a, icon: APPROACH_ICONS[i] }))}
            />
            <RichBanner
              icon={<PenTool size={20} />}
              label="O papel do Figma"
              title="Menos regras, mais refinamento"
              text="O Figma deixou de ser o lugar de decidir regras e passou a cuidar do refinamento visual e da documentação."
              link={{ href: `/trabalhos/${DESIGN_IA_SLUG}`, label: 'Como esse processo com IA funciona' }}
            />
          </>
        }
      >
        <RichP>
          Sem acesso a quem opera, aproveitei ao máximo quem estava disponível. Primeiro, organizei
          o que já existia e ouvi os times do cliente.
        </RichP>
        <RichP>
          Depois, transformei o wireframe em instrumento de investigação: telas funcionais geradas
          com IA a partir das histórias e dos componentes do Design System.
        </RichP>
        <RichP>
          Essas telas eram publicadas em uma URL para o cliente navegar e validar.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="solucao"
        index={3}
        title="Solução"
        heading="O que o wireframe revelou"
        wide={
          <>
            <RichCards
              columns={2}
              items={TARS_V2_FINDINGS.map((f) => ({ ...f, highlight: true }))}
            />
            <TarsPrototype screens={PROTOTYPE_SCREENS} />
          </>
        }
      >
        <RichP>
          Navegando pelas telas, o cliente passou a validar o fluxo real, e não a descrição dele.
          Em dois módulos, o wireframe mostrou que a história escondia um produto maior do que o
          previsto.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="resultado"
        index={4}
        title="Resultado"
        heading="Menos retrabalho, decisões mais cedo"
        wide={
          <>
            <RichCards
              columns={2}
              items={TARS_V2_METRICS.map((m) => ({ ...m, highlight: true }))}
            />
            <RichNote>
              Observado ao longo do projeto, comparando o processo antes e depois da mudança.
            </RichNote>
          </>
        }
      >
        <RichP>
          Levar as regras de negócio para o wireframe mudou onde o esforço acontecia: os ajustes
          ficaram mais baratos, as aprovações mais rápidas e a Engenharia ganhou uma referência
          funcional mais cedo.
        </RichP>
        <RichP>
          A dor do TI também ganhou resposta própria: um módulo de dados mestres para editar
          cadastros sem mexer no banco de dados.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="evolucao"
        index={5}
        title="Evolução do projeto"
        heading="O que os números ainda não mostram"
        wide={
          <RichCards
            columns={2}
            items={TARS_V2_TIMELINE.map((t, i) => ({
              ...t,
              icon: i === 0 ? <CalendarClock size={20} /> : <CircleCheck size={20} />,
            }))}
          />
        }
      >
        <RichP>
          Os ganhos de processo vieram junto com um projeto que cresceu além do planejado e que
          segue em construção.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="aprendizados"
        index={6}
        title="Aprendizados"
        heading="O que eu levo"
        wide={
          <RichCards
            columns={2}
            items={TARS_V2_LEARNINGS.map((l, i) => ({
              ...l,
              icon: i === 0 ? <Lightbulb size={20} /> : <RotateCcw size={20} />,
              highlight: true,
            }))}
          />
        }
      >
        <RichP>
          Mais do que acelerar entregas, o projeto mudou o papel do wireframe no meu processo: de
          etapa intermediária a ferramenta de investigação, principalmente quando o acesso a quem
          usa o sistema é limitado.
        </RichP>
      </CaseRichSection>

      <CaseExplore currentSlug={TARS_SLUG} />

      <BannerSection hideLabel />
    </>
  )
}
