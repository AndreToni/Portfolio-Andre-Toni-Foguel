import type { Metadata } from 'next'
import { SHARE_IMAGE } from '@/content/share'
import {
  CalendarClock,
  CloudUpload,
  Compass,
  Search,
  FileSearch,
  House,
  LayoutDashboard,
  Lightbulb,
  ListChecks,
  LogIn,
  MessagesSquare,
  Microscope,
  Network,
  Users,
} from 'lucide-react'
import { CaseHero } from '@/components/sections/case/CaseHero/CaseHero'
import {
  CaseRichSection,
  RichBanner,
  RichCards,
  RichList,
  RichP,
} from '@/components/sections/case/CaseRichSection/CaseRichSection'
import { CaseExplore } from '@/components/sections/case/CaseExplore/CaseExplore'
import { IpamPrototype } from '@/components/sections/case/ipam/IpamPrototype'
import { CaseNav } from '@/components/ui/CaseNav/CaseNav'
import { BannerSection } from '@/components/sections/BannerSection/BannerSection'
import {
  IPAM_HERO,
  IPAM_METRICS,
  IPAM_NAV,
  IPAM_PROBLEMS,
  IPAM_EVOLUTION,
  IPAM_PROCESS,
  IPAM_PROFILES,
  IPAM_SLUG,
  IPAM_SOLUTIONS,
} from '@/content/ipam'

export const metadata: Metadata = {
  title: IPAM_HERO.title,
  description: IPAM_HERO.subtitle,
  openGraph: {
    title: `${IPAM_HERO.title} | Toni Foguel`,
    description: IPAM_HERO.subtitle,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${IPAM_HERO.title} | Toni Foguel`,
    description: IPAM_HERO.subtitle,
    images: [SHARE_IMAGE],
  },
}

const PROCESS_ICONS = [
  <FileSearch key="desk" size={20} />,
  <MessagesSquare key="entrevistas" size={20} />,
  <Lightbulb key="brainstorm" size={20} />,
  <Network key="sitemap" size={20} />,
]
const PROFILE_ICONS = [<House key="morador" size={20} />, <Users key="animador" size={20} />, <Microscope key="cientista" size={20} />]
const SOLUTION_ICONS = [
  <LogIn key="login" size={20} />,
  <ListChecks key="campos" size={20} />,
  <CloudUpload key="offline" size={20} />,
  <LayoutDashboard key="painel" size={20} />,
]

/**
 * Case IPAM — layout enxuto dos cases em destaque (CaseRichSection + cards),
 * mantendo a imagem de capa no hero e com o protótipo navegável na Solução.
 */
export default function IpamCasePage() {
  return (
    <>
      <CaseNav items={IPAM_NAV} />

      <CaseHero data={IPAM_HERO} />

      <CaseRichSection
        id="contexto"
        index={0}
        title="Contexto"
        heading="Decisões institucionais baseadas em dados sem dono"
        wide={
          <RichBanner
            icon={<Compass size={20} />}
            label="O desafio"
            title="Dados confiáveis do campo até a análise"
            text="O contrato previa um app de coleta. O diagnóstico mostrou que o problema ia além: era garantir que cada dado chegasse confiável a quem decidia."
          />
        }
      >
        <RichP>
          O IPAM Amazônia monitora produção familiar, indicadores sociais e unidades de
          conservação.
        </RichP>
        <RichP>
          No campo, moradores respondiam formulários com o apoio de um animador, um técnico de
          campo. Depois, os cientistas do IPAM analisavam esses dados. Tudo passava pelo Google
          Forms.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="problema"
        index={1}
        title="Problema"
        heading="Ninguém sabia quem tinha respondido o quê"
        wide={
          <RichCards
            columns={3}
            items={IPAM_PROFILES.map((p, i) => ({ ...p, icon: PROFILE_ICONS[i] }))}
          />
        }
      >
        <RichP>
          O formulário podia ser respondido dezenas de vezes com o mesmo e-mail. Para os
          cientistas, isso significava dados sem autoria e difíceis de validar.
        </RichP>
        <RichList items={IPAM_PROBLEMS} />
      </CaseRichSection>

      <CaseRichSection
        id="abordagem"
        index={2}
        title="Abordagem"
        heading="Olhar o fluxo real, não o documentado"
        wide={
          <RichCards
            columns={4}
            items={IPAM_PROCESS.map((p, i) => ({ ...p, icon: PROCESS_ICONS[i] }))}
          />
        }
      >
        <RichP>Parti dos formulários existentes e de quem gerenciava a coleta.</RichP>
        <RichP>
          Ficou claro que um app isolado não resolveria o problema, então propus ampliar o escopo
          com um painel de gestão.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="solucao"
        index={3}
        title="Solução"
        heading="Um app para o campo e um painel para a análise"
        wide={
          <>
            <RichCards
              columns={4}
              items={IPAM_SOLUTIONS.map((s, i) => ({ ...s, icon: SOLUTION_ICONS[i], highlight: true }))}
            />
            <IpamPrototype />
          </>
        }
      >
        <RichP>Cada perfil ganhou o seu fluxo, e cada problema, uma resposta na interface.</RichP>
      </CaseRichSection>

      <CaseRichSection
        id="impacto"
        index={4}
        title="Impacto"
        heading="Rastreabilidade do campo à análise"
        wide={<RichCards columns={3} items={IPAM_METRICS.map((m) => ({ ...m, highlight: true }))} />}
      >
        <RichP>
          Segundo a PO do projeto, o produto se provou funcional em campo e resolveu as principais
          dores: autoria, consistência e acompanhamento dos dados pelos cientistas.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="evolucao"
        index={5}
        title="Evolução do projeto"
        heading="Um escopo maior pedia um contrato maior"
        wide={
          <RichCards
            columns={2}
            items={IPAM_EVOLUTION.map((e, i) => ({
              ...e,
              icon: i === 0 ? <Search size={20} /> : <CalendarClock size={20} />,
            }))}
          />
        }
      >
        <RichP>
          O contrato previa só o app de coleta. O discovery mostrou que, sem um lugar para
          acompanhar os dados, o problema dos cientistas continuaria sem resposta.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="aprendizados"
        index={6}
        title="Aprendizados"
        heading="O escopo do contrato nem sempre é o problema real"
        wide={
          <RichBanner
            icon={<Lightbulb size={20} />}
            label="O que funcionou"
            title="Negociar quando o escopo cresce"
            text="A capacidade de negociar a expansão do contrato quando o escopo do projeto aumentou."
          />
        }
      >
        <RichP>
          O briefing pedia um app de coleta, mas a dor real estava em quem analisava os dados.
          Olhar o fluxo inteiro, do campo à análise, mostrou o que faltava no escopo.
        </RichP>
        <RichP>
          Defender essa mudança foi tão importante quanto desenhá-la: o painel só existiu porque
          o contrato cresceu junto com o problema.
        </RichP>
      </CaseRichSection>

      <CaseExplore currentSlug={IPAM_SLUG} />

      <BannerSection hideLabel />
    </>
  )
}
