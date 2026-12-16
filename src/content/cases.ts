/**
 * cases.ts — fonte única de verdade para todas as páginas de case.
 * Para mudar o conteúdo de um case, basta editar o objeto correspondente.
 * Os cases da Balq, do IPAM e do TARS têm página própria (src/content/balq.ts, ipam.ts, tarsV2.ts).
 */

export interface CaseSectionContent {
  title: string
  paragraphs: string[]
  items?: string[]
  images?: string[] // caminhos das imagens de placeholder
}

export interface CaseNumber {
  value: string
  label: string
  detail?: string
}

export interface CaseData {
  slug: string
  title: string
  subtitle: string
  category: string
  year: string
  company: string
  role: string
  kpi: string
  duration?: string   // usado quando segment/platform não existem
  segment?: string    // ex: "Automação industrial"
  platform?: string   // ex: "Web · Tablet"
  tags: string[]
  coverImage: string
  navSections: { id: string; label: string }[]
  context: CaseSectionContent
  problem: CaseSectionContent
  restrictions: CaseSectionContent
  decisionProcess: CaseSectionContent
  errorsAdjustments: CaseSectionContent
  solution: CaseSectionContent
  deliverables: CaseSectionContent
  impact: CaseSectionContent
  learnings: CaseSectionContent
  numbers: CaseNumber[]
}

const NAV_SECTIONS = [
  { id: 'contexto', label: 'Contexto' },
  { id: 'problema', label: 'Problema' },
  { id: 'restricoes', label: 'Restrições' },
  { id: 'processo-de-decisao', label: 'Processo de decisão' },
  { id: 'erros-e-ajustes', label: 'Erros e ajustes' },
  { id: 'solucao', label: 'Solução' },
  { id: 'principais-entregas', label: 'Principais entregas' },
  { id: 'impacto', label: 'Impacto' },
  { id: 'aprendizados', label: 'Aprendizados' },
  { id: 'numeros-do-projeto', label: 'Números do projeto' },
  { id: 'outros-projetos', label: 'Outros trabalhos' },
]

export const CASES: CaseData[] = [
  /* ─────────────────────────────────────
     Case 02 — Angeplus / Prever · Planos funerários
  ───────────────────────────────────── */
  {
    slug: 'planosfunerarios-mobile',
    title: 'Experiência digital para planos funerários multirregionais',
    subtitle:
      'Estruturação de hub de acesso considerando regras por plano, estado e ano, com foco em uso mobile.',
    category: 'PLANOS FUNERÁRIOS · MOBILE',
    year: '2022',
    company: 'Angeplus / Prever',
    role: 'Product Designer',
    segment: 'Planos funerários',
    platform: 'Mobile · Web App',
    kpi: 'Aproximadamente 90% de adesão ao ambiente digital por parte dos assinantes.',
    tags: ['UX Research', 'Mobile', 'Produto Regulado', 'Arquitetura de Informação', 'Discovery'],
    coverImage: '/works/Banner-2.png',
    navSections: NAV_SECTIONS,
    context: {
      title: 'Contexto',
      paragraphs: [
        'A Ferreri atuava como software house no desenvolvimento do Angeplus, produto digital criado para a Prever, uma das maiores empresas do setor funerário do sul do Brasil. No período pós-pandemia, a Prever iniciou uma iniciativa estratégica para digitalizar todas as jornadas do cliente, facilitando o acesso a informações e benefícios relacionados aos planos funerários.',
      ],
    },
    problem: {
      title: 'Problema',
      paragraphs: [
        'O desafio central estava na complexidade estrutural do produto, que resultava em fluxos fragmentados, dificuldade de navegação e alto risco de confusão para o usuário final:',
      ],
      items: [
        'Múltiplas frentes de serviço (funerário, saúde, pets, planos, clube de benefícios)',
        'Regras de acesso variáveis conforme plano contratado',
        'Variação de planos por estado (PR, SC e RS)',
        'Mudanças anuais de planos, gerando experiências diferentes para assinantes antigos e novos',
      ],
    },
    restrictions: {
      title: 'Restrições',
      paragraphs: [
        'O projeto possuía restrições relevantes que moldaram toda a estratégia de produto e experiência:',
      ],
      items: [
        'Impossibilidade de testes diretos com usuários, por decisão da Prever.',
        'Termos de uso e políticas de privacidade diferentes por estado, exigindo cuidado jurídico.',
        'Comportamento de uso: cerca de 90% dos acessos eram via celular, o que direcionou decisões de plataforma.',
        'Limitação técnica: ausência de time mobile nativo, impossibilitando o desenvolvimento de apps iOS e Android do zero.',
        'Restrições legislativas que impediam a unificação total das frentes em um único branding.',
        'Perfil do público (majoritariamente entre 35 e 50 anos), exigindo soluções simples e de fácil adoção.',
        'Planos versionados por ano, gerando regras de acesso diferentes para usuários de anos distintos.',
      ],
    },
    decisionProcess: {
      title: 'Processo de decisão',
      paragraphs: [
        'Diante das limitações jurídicas, avaliamos duas alternativas: unificar todas as frentes do produto ou criar um hub central com controle de acesso por plano, estado e ano.',
        'Optamos pelo hub por ser mais viável no curto prazo, evitar conflitos legais e permitir escalabilidade. Como a maioria acessava via celular, decidimos lançar como Web App nas stores.',
      ],
    },
    errorsAdjustments: {
      title: 'Erros e ajustes',
      paragraphs: [
        'A decisão pelo hub gerou estranhamento inicial, exigindo ajustes na comunicação e na organização dos fluxos.',
        'Também subestimamos a complexidade de publicação nas stores sem time mobile. Refinamos a estrutura de acesso e adaptamos o Web App para garantir usabilidade consistente no ambiente mobile.',
      ],
    },
    solution: {
      title: 'Solução',
      paragraphs: [
        'A solução consistiu na estruturação de um hub central de acesso, capaz de controlar permissões por plano, estado e ano, organizar as diferentes frentes do produto de forma clara e reduzir a complexidade percebida pelo usuário final.',
        'O foco não foi apenas visual, mas estrutural e estratégico, garantindo consistência mesmo com regras complexas por trás.',
      ],
      images: ['/works/Telas-2.png'],
    },
    deliverables: {
      title: 'Principais entregas',
      paragraphs: [],
      items: [
        'Mapeamento das jornadas considerando as regras específicas de cada plano',
        'Prototipação focada em mobile, com ajustes mínimos para desktop',
        'Criação de interfaces claras e hierarquizadas, priorizando leitura e simplicidade',
        'Desenvolvimento de assets visuais (ícones, banners e identidade do app)',
        'Preparação e suporte para publicação do Web App nas lojas (App Store e Play Store)',
      ],
    },
    impact: {
      title: 'Impacto',
      paragraphs: [
        'Alto nível de satisfação do cliente e dos usuários, especialmente no uso mobile.',
        'Feedback positivo contínuo nas stores durante o período do projeto. Consolidação do Web App como principal ponto de contato digital da Prever com seus clientes.',
      ],
    },
    learnings: {
      title: 'Aprendizados',
      paragraphs: [],
      items: [
        'A padronização de planos se mostrou essencial para a sustentabilidade do produto a longo prazo.',
        'A ausência de um time mobile nativo gera limitações importantes de escala e manutenção.',
        'Projetos com alta complexidade regulatória exigem decisões de UX fortemente alinhadas a jurídico e negócio.',
        'Mobile não era apenas um canal, mas o principal contexto de uso do produto.',
      ]
    },
    numbers: [
      { value: '90%', label: 'adesão digital', detail: 'pelos assinantes ao ambiente digital' },
      { value: '3', label: 'estados', detail: 'atendidos: PR, SC e RS' },
      { value: 'Web App', label: 'nas stores', detail: 'publicado na App Store e Play Store' },
    ],
  },
]

export function getCaseBySlug(slug: string): CaseData | undefined {
  return CASES.find((c) => c.slug === slug)
}
