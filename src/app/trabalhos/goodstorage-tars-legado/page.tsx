import type { Metadata } from 'next'
import { SHARE_IMAGE } from '@/content/share'
import {
  CalendarClock,
  Calculator,
  Compass,
  CircleCheck,
  Database,
  FileClock,
  FileText,
  LayoutTemplate,
  Network,
  PenTool,
  ShieldCheck,
  Target,
  Truck,
  UserRound,
  UsersRound,
} from '@/components/ui/Icon/Icon'
import { CaseHero } from '@/components/sections/case/CaseHero/CaseHero'
import {
  CaseRichSection,
  RichCards,
  RichAccordion,
  RichP,
  RichBanner,
  RichGroupTitle,
} from '@/components/sections/case/CaseRichSection/CaseRichSection'
import { CaseQuote } from '@/components/sections/case/CaseQuote/CaseQuote'
import { CaseExplore } from '@/components/sections/case/CaseExplore/CaseExplore'
import { TarsProcessFlow } from '@/components/sections/case/tars/TarsProcessFlow'
import { TarsPrototype } from '@/components/sections/case/tars/TarsPrototype'
import { CaseNav } from '@/components/ui/CaseNav/CaseNav'
import { BannerSection } from '@/components/sections/BannerSection/BannerSection'
import {
  TARS_ANGLE_HIGHLIGHT,
  TARS_ANGLE_PROBLEMS,
  TARS_HERO,
  TARS_LEARNINGS,
  TARS_METRICS,
  TARS_NAV,
  TARS_SCOPE,
  TARS_SLUG,
  TARS_STRATEGY,
} from '@/content/tars'

export const metadata: Metadata = {
  title: TARS_HERO.title,
  description: TARS_HERO.subtitle,
  // Página legado: mantida para consulta, fora dos buscadores
  robots: { index: false, follow: false },
  openGraph: {
    title: `${TARS_HERO.title} | Toni Foguel`,
    description: TARS_HERO.subtitle,
    // Sempre o banner do portfólio (public/brand/og-banner.png), nunca a imagem do cliente
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${TARS_HERO.title} | Toni Foguel`,
    description: TARS_HERO.subtitle,
    images: [SHARE_IMAGE],
  },
}

const SCOPE_ICONS = [
  <FileText key="contratos" size={20} />,
  <Truck key="operacao" size={20} />,
  <Database key="dados" size={20} />,
  <Calculator key="comercial" size={20} />,
  <UserRound key="locatario" size={20} />,
  <ShieldCheck key="governanca" size={20} />,
]

const toMetricCard = (m: (typeof TARS_METRICS)[number]) => ({
  value: m.value,
  title: m.label,
  text: m.detail,
  highlight: true,
})

const ANGLE_ICONS = [
  <FileClock key="conhecimento" size={20} />,
  <UsersRound key="po" size={20} />,
]

/**
 * Case TARS (GoodStorage) — versão legado, mantida para consulta.
 * A versão atual está em /trabalhos/goodstorage-tars (tarsV2.ts).
 * Reaproveita os componentes dos cases (Hero, Nav, Explore, Banner),
 * mas com estrutura de seções e diagramas específica deste case.
 * Ordem das seções segue o índice do TARS_NAV (par = dark, ímpar = light).
 */
export default function TarsLegacyCasePage() {
  return (
    <>
      <CaseNav items={TARS_NAV} />

      <CaseHero data={TARS_HERO} />

      {/* Imersão */}
      <CaseRichSection
        id="imersao"
        index={0}
        title="Imersão"
        heading="Um ERP legado já não acompanhava a evolução do negócio."
        wide={
          <RichBanner
            icon={<Compass size={20} />}
            label="O desafio"
            title="Mais do que construir um novo ERP"
            text="Estabelecer um processo de Design capaz de lidar com incertezas, reduzir retrabalho e sustentar a evolução de um produto complexo em um prazo curto."
          />
        }
      >
        <RichP>
          A GoodStorage precisava substituir seu ERP legado por uma solução proprietária capaz de
          acompanhar a expansão da operação.
        </RichP>
        <RichP>
          O projeto apresentava desafios importantes: regras de negócio complexas, uma base de
          conhecimento fornecida pelo cliente que apresentava desatualizações, Key Users inacessíveis
          para Discovery e um prazo inicialmente estabelecido de nove meses para
          desenvolvimento da primeira versão.
        </RichP>
      </CaseRichSection>

      {/* Escopo de atuação */}
      <CaseRichSection
        id="escopo"
        index={1}
        title="Escopo de atuação"
        heading="Diferentes domínios de negócio, uma única plataforma."
        wide={
          /* Mapa "Domínios e módulos do TARS" (TarsRequirementsMap) oculto por enquanto */
          <RichCards
            items={TARS_SCOPE.map((s, i) => ({
              icon: SCOPE_ICONS[i],
              title: s.label,
              text: s.text.charAt(0).toUpperCase() + s.text.slice(1),
              highlight: true,
            }))}
          />
        }
      >
        <RichP>
          Durante os nove meses de atuação, participei da concepção de diferentes módulos do TARS,
          abrangendo processos administrativos, comerciais, contratuais e operacionais.
        </RichP>
        <RichP>
          A diversidade dos módulos exigiu compreender diferentes regras de negócio, dependências
          entre funcionalidades e níveis de autorização, mantendo a consistência da experiência em
          toda a plataforma.
        </RichP>
      </CaseRichSection>

      {/* Estratégia */}
      <CaseRichSection
        id="estrategia"
        index={2}
        title="Estratégia"
        heading="Adaptando o processo de Design à complexidade do projeto."
        wide={<RichCards items={TARS_STRATEGY.map((s) => ({ ...s, highlight: true }))} />}
      >
        <RichP>
          Diante das restrições, adaptei a atuação de Design para priorizar três frentes: validação
          antecipada, eficiência operacional e integração entre as áreas.
        </RichP>
        <RichP>
          Essa abordagem exigiu uma mudança na distribuição das responsabilidades entre Produto e
          Design, evitando redundâncias na documentação e concentrando os esforços de cada área nas
          informações necessárias para o desenvolvimento.
        </RichP>
      </CaseRichSection>

      {/* Ângulo de entrada */}
      <CaseRichSection
        id="angulo"
        index={3}
        title="Ângulo de entrada"
        heading="Conectando conhecimento, decisões e execução ao longo do desenvolvimento."
        wide={
          <>
            <RichCards
              columns={2}
              items={TARS_ANGLE_PROBLEMS.map((p, i) => ({
                icon: ANGLE_ICONS[i],
                title: p.title,
                text: p.text,
                highlight: true,
              }))}
            />
            <RichBanner
              icon={<Network size={20} />}
              label="Como respondi"
              title={TARS_ANGLE_HIGHLIGHT.title}
              text={TARS_ANGLE_HIGHLIGHT.text}
            />
          </>
        }
      >
        <RichP>
          Dois fatores exigiram uma atuação mais próxima entre Design, Produto, Engenharia e QA: a
          inconsistência da base de conhecimento fornecida pelo cliente e a transição de Product
          Owner.
        </RichP>
      </CaseRichSection>

      {/* Citação — largura total */}
      <CaseQuote>
        Mais do que projetar a experiência, meu papel passou a ser conectar o produto às decisões
        de todas as áreas.
      </CaseQuote>

      {/* Solução */}
      <CaseRichSection
        id="solucao"
        index={4}
        title="Solução"
        heading="O wireframe como centro da construção e validação do produto."
        wide={
          <>
            {/* Antes × depois — cards espelhados: mesmos termos, mesma estrutura */}
            <RichCards
              columns={2}
              items={[
                {
                  tag: 'Antes',
                  title: 'Consequências de decisões na alta fidelidade',
                  value: '~4h',
                  unit: 'de ajuste por alteração de regra, no layout de alta fidelidade',
                  text: 'As regras de negócio eram discutidas na alta fidelidade, e cada ajuste exigia revisar fluxos e layouts em todas as telas de detalhe.',
                },
                {
                  tag: 'Depois',
                  title: 'Consequências de decisões no wireframe',
                  value: '<1h',
                  unit: 'de ajuste por alteração de regra, no layout e fluxo do wireframe',
                  text: 'As regras de negócio passaram a ser validadas no wireframe, criado com IA e os componentes do Design System. Cada alteração era feita por linguagem natural, inclusive por áudio.',
                  highlight: true,
                },
              ]}
            />

            {/* Protótipo navegável da solução (Figma a conectar) */}
            <TarsPrototype
              screens={{
                workflows: {
                  desktop: '/prototypes/tars/workflows.html',
                  tablet: '/prototypes/tars/workflows.html',
                  mobile: '/prototypes/tars/workflows.html',
                },
                contratos: {
                  desktop: '/prototypes/tars/contratos.html',
                  tablet: '/prototypes/tars/contratos.html',
                  mobile: '/prototypes/tars/contratos.html',
                },
                orcamento: {
                  desktop: '/prototypes/tars/orcamentos.html',
                  tablet: '/prototypes/tars/orcamentos.html',
                  mobile: '/prototypes/tars/orcamentos.html',
                },
                locatario: {
                  desktop: '/prototypes/tars/locatarios.html',
                  tablet: '/prototypes/tars/locatarios.html',
                  mobile: '/prototypes/tars/locatarios.html',
                },
                blacklist: {
                  desktop: '/prototypes/tars/blacklist.html',
                  tablet: '/prototypes/tars/blacklist.html',
                  mobile: '/prototypes/tars/blacklist.html',
                },
                parametros: {
                  desktop: '/prototypes/tars/parametros.html',
                  tablet: '/prototypes/tars/parametros.html',
                  mobile: '/prototypes/tars/parametros.html',
                },
              }}
            />

            {/* Papel de cada ferramenta */}
            <RichGroupTitle
              title="Uma nova dinâmica entre Design e Engenharia"
              text="A mudança também redistribuiu o papel de cada ferramenta ao longo do desenvolvimento."
            />
            <RichCards
              columns={2}
              items={[
                {
                  icon: <LayoutTemplate size={20} />,
                  title: 'Wireframe · referência funcional',
                  text: 'Construído com componentes do Design System e referências alinhadas ao Front-end. A Engenharia passou a iniciar o desenvolvimento a partir dos wireframes aprovados.',
                  highlight: true,
                },
                {
                  icon: <PenTool size={20} />,
                  title: 'Figma · documentação visual',
                  text: 'Deixou de ser o principal ambiente de ideação e passou a concentrar a documentação visual, a especificação de componentes e o suporte a QA e implementação.',
                  highlight: true,
                },
              ]}
            />
            <RichBanner
              icon={<Target size={20} />}
              label="Resultado"
              title="Decisões funcionais antecipadas"
              text="As discussões funcionais passaram a acontecer nos wireframes, e a alta fidelidade ficou concentrada no refinamento visual, com menos esforço em alterações."
            />
          </>
        }
      >
        <RichP>
          A principal mudança foi transformar os wireframes no ambiente central de ideação,
          experimentação e validação das regras de negócio.
        </RichP>
        <RichP>
          Antes, muitas decisões de negócio só eram discutidas na alta fidelidade. Com a nova
          abordagem, elas passaram a ser antecipadas para os wireframes, construídos com apoio de IA
          e componentes alinhados ao Design System.
        </RichP>
      </CaseRichSection>

      {/* Experimentação com IA */}
      <CaseRichSection
        id="ia"
        index={5}
        title="Experimentação com IA"
        heading="Da utilização de IA à estruturação de um processo de Design aumentado."
        wide={<TarsProcessFlow />}
      >
        <RichP>
          O TARS se tornou um laboratório para entender como LLMs podem contribuir ao longo das
          etapas do Double Diamond. Com a Gestão de Operações e Produto, construí métodos e
          automações para um processo mais enxuto.
        </RichP>
        <RichP>
          Com a metodologia BMAD para centralizar o conhecimento do projeto, a IA passou a acessar
          as referências do Design System, as histórias no Azure e os componentes adotados pelo
          Front-end na geração de wireframes, aproximando o que era definido em Design do que seria
          implementado.
        </RichP>
        <RichP>
          O processo foi documentado e evoluído continuamente: fluxos testados, resultados
          observados, instruções refinadas e aprendizados incorporados. O objetivo era integrar IA
          ao Design sem comprometer o pensamento crítico e o papel estratégico do designer.
        </RichP>
      </CaseRichSection>

      {/* Impacto */}
      <CaseRichSection
        id="impacto"
        index={6}
        title="Impacto"
        heading="Menos retrabalho, decisões antecipadas e maior eficiência entre Design e Engenharia."
        wide={
          <>
            {/* Ganhos de eficiência: 3 percentuais + 2 ganhos operacionais, grade sem vazios */}
            <RichCards columns={4} items={TARS_METRICS.map(toMetricCard)} />

          </>
        }
      >
        <RichP>
          A mudança no processo trouxe ganhos importantes na velocidade e na consistência das
          entregas, da construção dos wireframes até o início da implementação.
        </RichP>
      </CaseRichSection>

      {/* Evolução do planejamento */}
      <CaseRichSection
        id="planejamento"
        index={7}
        title="Evolução do planejamento"
        heading="Um projeto que seguiu evoluindo além do previsto."
        wide={
          <RichCards
            columns={2}
            items={[
              {
                icon: <CalendarClock size={20} />,
                title: 'Prazo e equipe revisados',
                text: 'O projeto ultrapassou o prazo inicial de nove meses. A equipe foi ampliada e o planejamento revisado para comportar a complexidade real da solução.',
              },
              {
                icon: <CircleCheck size={20} />,
                title: 'Validação nas homologações',
                text: 'Com o produto ainda em desenvolvimento, os indicadores de negócio não estão disponíveis. As homologações com QA e cliente trouxeram retornos positivos sobre o uso das funcionalidades.',
              },
            ]}
          />
        }
      >
        <RichP>
          Os ganhos de processo aconteceram em paralelo a um replanejamento do projeto, necessário
          para acompanhar a complexidade real da solução.
        </RichP>
      </CaseRichSection>

      {/* Aprendizados */}
      <CaseRichSection
        id="aprendizados"
        index={8}
        title="Aprendizados"
        heading="Eficiência em Design não significa apenas produzir mais rápido."
      >
        <RichAccordion items={TARS_LEARNINGS} />
      </CaseRichSection>

      <CaseQuote>
        Melhorar a eficiência de Design é transformar a maneira como as decisões são construídas,
        validadas e compartilhadas entre as áreas.
      </CaseQuote>

      <CaseExplore currentSlug={TARS_SLUG} />

      <BannerSection hideLabel />
    </>
  )
}
