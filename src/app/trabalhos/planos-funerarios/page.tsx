import type { Metadata } from 'next'
import { SHARE_IMAGE } from '@/content/share'
import {
  Compass,
  FileSearch,
  Gift,
  HeartPulse,
  KeyRound,
  Lightbulb,
  MapPin,
  MessagesSquare,
  Smartphone,
  Store,
  UserRound,
  UsersRound,
  Wallet,
  Workflow,
  CheckCircle2,
  Combine,
} from 'lucide-react'
import { CaseHero } from '@/components/sections/case/CaseHero/CaseHero'
import {
  CaseRichSection,
  RichBanner,
  RichCards,
  RichDesktopBreak,
  RichList,
  RichP,
} from '@/components/sections/case/CaseRichSection/CaseRichSection'
import { PreverPrototype } from '@/components/sections/case/prever/PreverPrototype'
import { CaseExplore } from '@/components/sections/case/CaseExplore/CaseExplore'
import { CaseNav } from '@/components/ui/CaseNav/CaseNav'
import { BannerSection } from '@/components/sections/BannerSection/BannerSection'
import {
  PREVER_EVOLUTION,
  PREVER_HERO,
  PREVER_LEARNINGS,
  PREVER_METRICS,
  PREVER_NAV,
  PREVER_PROBLEMS,
  PREVER_PROFILES,
  PREVER_PROCESS,
  PREVER_SLUG,
  PREVER_SOLUTIONS,
} from '@/content/prever'

export const metadata: Metadata = {
  title: PREVER_HERO.title,
  description: PREVER_HERO.subtitle,
  openGraph: {
    title: `${PREVER_HERO.title} | Toni Foguel`,
    description: PREVER_HERO.subtitle,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PREVER_HERO.title} | Toni Foguel`,
    description: PREVER_HERO.subtitle,
    images: [SHARE_IMAGE],
  },
}

const PROFILE_ICONS = [<UserRound key="assinante" size={20} />, <UsersRound key="filho" size={20} />]
const PROCESS_ICONS = [
  <FileSearch key="desk" size={20} />,
  <MessagesSquare key="brainstorm" size={20} />,
  <Workflow key="fluxogramas" size={20} />,
  <Smartphone key="mobile" size={20} />,
  <UsersRound key="negocio" size={20} />,
]
const SOLUTION_ICONS = [
  <KeyRound key="hub" size={20} />,
  <Wallet key="boletos" size={20} />,
  <HeartPulse key="saude" size={20} />,
  <Gift key="clube" size={20} />,
  <MapPin key="funerarias" size={20} />,
]

/**
 * Case Prever — layout enxuto dos cases em destaque (CaseRichSection + cards),
 * mantendo a imagem de capa no hero. Substitui o case antigo planosfunerarios-mobile na home.
 */
export default function PreverCasePage() {
  return (
    <>
      <CaseNav items={PREVER_NAV} />

      <CaseHero data={PREVER_HERO} />

      <CaseRichSection
        id="contexto"
        index={0}
        title="Contexto"
        heading="Um balcão de funerária que precisava caber no celular"
        wide={
          <RichBanner
            icon={<Compass size={20} />}
            label="O desafio"
            title={<>Levar o atendimento físico<RichDesktopBreak /> para o digital</>}
            text="Transformar em produto os serviços que dependiam do balcão e do telefone, para um público majoritariamente acima dos 50 anos."
          />
        }
      >
        <RichP>
          A Prever é uma das maiores empresas do setor funerário do Sul do Brasil. Para ver um
          boleto, usar um benefício ou encontrar uma funerária, o assinante ia até o balcão ou
          ligava para a central.
        </RichP>
        <RichP>
          Muitas vezes, quem cuidava do plano eram os filhos dos assinantes, sem tempo para ir
          até lá.
        </RichP>
        <RichP>
          Quando entrei na Ferreri, o produto digital existia havia um ano, mas mostrava só os
          tipos de plano e poucas informações sobre o plano atual.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="problema"
        index={1}
        title="Problema"
        heading="Um serviço presencial, com regras que mudavam a cada assinante"
        wide={
          <RichCards
            columns={2}
            items={PREVER_PROFILES.map((p, i) => ({ ...p, icon: PROFILE_ICONS[i] }))}
          />
        }
      >
        <RichP>
          No balcão, um atendente explicava a cada assinante o que o plano dele incluía. No
          digital, essa explicação precisava estar na própria tela, mesmo com regras que mudavam
          de pessoa para pessoa:
        </RichP>
        <RichList items={PREVER_PROBLEMS} />
      </CaseRichSection>

      <CaseRichSection
        id="abordagem"
        index={2}
        title="Abordagem"
        heading="Redesenhar a jornada do balcão para a tela"
        wide={
          <RichCards
            columns={3}
            items={PREVER_PROCESS.map((p, i) => ({ ...p, icon: PROCESS_ICONS[i] }))}
          />
        }
      >
        <RichP>
          Cada serviço foi mapeado a partir dos insumos cedidos pela Prever e redesenhado para o
          digital, considerando as regras de cada plano.
        </RichP>
        <RichP>
          Para que cada assinante visse só o que era dele, optamos por um hub com acesso
          controlado por plano, estado e ano, já que unificar todas as frentes esbarrava em
          restrições legais.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="solucao"
        index={3}
        title="Solução"
        heading="Do balcão para o digital, serviço por serviço"
        wide={
          <>
            <RichCards
              columns={3}
              items={PREVER_SOLUTIONS.map((s, i) => ({ ...s, icon: SOLUTION_ICONS[i], highlight: true }))}
            />
            <PreverPrototype />
          </>
        }
      >
        <RichP>
          Desenhei o hub e a maior parte dos serviços que passaram do atendimento físico para o
          digital.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="impacto"
        index={4}
        title="Impacto"
        heading="O balcão na palma da mão"
        wide={<RichCards columns={3} items={PREVER_METRICS.map((m) => ({ ...m, highlight: true }))} />}
      >
        <RichP>
          Com os serviços no digital, 90% dos assinantes ativos passaram a usar o produto,
          segundo o Analytics.
        </RichP>
        <RichP>
          A adesão foi impulsionada pelas campanhas de marketing, pela indicação nas unidades
          físicas, por disparos de e-mail e pelo contexto da pandemia, em que o público mais
          velho evitava sair de casa e os filhos ganharam um jeito de cuidar do plano sem ir ao
          balcão.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="evolucao"
        index={5}
        title="Evolução do projeto"
        heading="Um produto que segue crescendo"
        wide={
          <RichCards
            columns={2}
            items={PREVER_EVOLUTION.map((e, i) => ({
              ...e,
              icon: i === 0 ? <Store size={20} /> : <Combine size={20} />,
            }))}
          />
        }
      >
        <RichP>
          Com os serviços no ar, o produto continuou evoluindo, tanto no jeito de chegar ao
          assinante quanto na própria oferta de planos.
        </RichP>
      </CaseRichSection>

      <CaseRichSection
        id="aprendizados"
        index={6}
        title="Aprendizados"
        heading="Digitalizar um serviço é redesenhar a jornada, não copiar o balcão"
        wide={
          <RichCards
            columns={2}
            items={PREVER_LEARNINGS.map((l, i) => ({
              ...l,
              icon: i === 0 ? <Lightbulb size={20} /> : <CheckCircle2 size={20} />,
              highlight: true,
            }))}
          />
        }
      >
        <RichP>
          Levar um atendimento presencial para o digital exigiu entender o serviço antes da tela,
          e entender quem de fato o usava.
        </RichP>
      </CaseRichSection>

      <CaseExplore currentSlug={PREVER_SLUG} />

      <BannerSection hideLabel />
    </>
  )
}
