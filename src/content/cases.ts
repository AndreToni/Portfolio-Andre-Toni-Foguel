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

  /* ─────────────────────────────────────
     Case 03 — Ferreri · Design System
  ───────────────────────────────────── */
  {
    slug: 'design-system-plataformas',
    title: 'Criação de Design System para múltiplos produtos digitais',
    subtitle:
      'Padronização de tokens, componentes e governança para reduzir retrabalho e acelerar entregas.',
    category: 'ESCALA · EFICIÊNCIA',
    year: '2022',
    company: 'Ferreri',
    role: 'Product Design',
    segment: 'Design Ops',
    platform: 'Figma · Web · Mobile',
    kpi: 'Redução de mais de 50% no tempo de produção, revisão e QA de novas telas.',
    tags: ['Design System', 'Tokens', 'Figma', 'Governança', 'Handoff técnico'],
    coverImage: '/works/Banner-3.png',
    navSections: NAV_SECTIONS,
    context: {
      title: 'Contexto',
      paragraphs: [
        'A Ferreri é uma software house que atua no desenvolvimento de diversos produtos digitais, com naturezas, contextos e regras de negócio diferentes.',
        'Com o crescimento do portfólio de produtos, surgiu um problema estrutural recorrente: a construção de interfaces não era escalável. Componentes eram constantemente recriados com pequenas variações visuais, apesar de resolverem os mesmos problemas funcionais.',
      ],
    },
    problem: {
      title: 'Problema',
      paragraphs: [
        'Ficou claro que, sem uma base sólida, o custo de manutenção e evolução dos produtos continuaria crescendo. Os principais sintomas eram:',
      ],
      items: [
        'Redundância de componentes',
        'Aumento de retrabalho',
        'Componentes duplicados com nomes diferentes em cada produto',
        'Inconsistência visual',
        'Sobrecarga para os times de design e desenvolvimento',
      ],
    },
    restrictions: {
      title: 'Restrições',
      paragraphs: [
        'O projeto possuía algumas particularidades importantes que direcionaram o projeto para uma abordagem incremental e colaborativa:',
      ],
      items: [
        'Projeto interno, sem restrições rígidas de prazo, permitindo uma evolução mais orgânica.',
        'Necessidade de criar componentes altamente reutilizáveis, mesmo que isso reduzisse a "personalidade" visual de alguns produtos.',
        'Forte dependência de alinhamento técnico, já que o Design System deveria ser facilmente traduzido para código.',
        'Escolha consciente do Figma Dev como ferramenta principal de handoff, visando reduzir fricção entre design e desenvolvimento.',
      ],
    },
    decisionProcess: {
      title: 'Processo de decisão',
      paragraphs: [
        'Por ser a primeira experiência do time com Design System, adotamos evolução incremental baseada em uso real. Revisamos os design tokens conforme o time amadurecia.',
        'Após avaliar ferramentas externas, centralizamos tudo no Figma para garantir adoção, eficiência e integração com desenvolvimento.',
      ],
    },
    errorsAdjustments: {
      title: 'Erros e ajustes',
      paragraphs: [
        'As primeiras versões estavam complexas demais e pouco práticas. A documentação dificultava aplicação consistentee a escalabilidade.',
        'Simplificamos a estrutura de tokens e reduzimos camadas desnecessárias, tornando o sistema mais utilizável, diminuindo fricção entre times e aumentando sustentabilidade.',
      ],
    },
    solution: {
      title: 'Solução',
      paragraphs: [
        'O objetivo da solução era criar um Design System modular, funcionando como um "lego", capaz de reduzir significativamente o tempo de produção de design e código.',
        'Para evitar a criação de componentes desnecessários, instituiu-se um processo de decisão: componentes fora do padrão eram discutidos em conjunto com a liderança de design, avaliando se a criação de um novo componente era realmente necessária ou se geraria retrabalho. Esse processo se tornou um ritual recorrente no time.',
      ],
      images: ['/works/Telas-3.png'],
    },
    deliverables: {
      title: 'Principais entregas',
      paragraphs: [
        'Nos primeiros quatro meses, foi construída a base do sistema. Nos meses seguintes, aplicação dos tokens em telas existentes e padronização de componentes:',
      ],
      items: [
        'Definição de design tokens (cores, tipografia, espaçamentos)',
        'Organização da arquitetura do Design System',
        'Separação clara entre arquivo de tokens e arquivo de componentes',
        'Aplicação dos tokens em telas existentes',
        'Padronização de componentes com documentação detalhada por tela',
        'Documentação indicando componentes utilizados, espaçamentos e estrutura de layout',
      ],
    },
    impact: {
      title: 'Impacto',
      paragraphs: [
        'Os impactos foram claros e mensuráveis no dia a dia do time: diminuição significativa de retrabalho entre design e desenvolvimento.',
        'Mudança no foco das discussões — menos debate sobre telas, mais conversas estratégicas sobre produto. O ganho de eficiência permitiu, inclusive, a redução do time de design, mantendo apenas um designer responsável pela evolução do sistema.',
      ]
    },
    learnings: {
      title: 'Aprendizados',
      paragraphs: [

      ],
      items: [
        'Design Systems são produtos vivos e exigem evolução contínua, não soluções fechadas.',
        'A documentação de tokens precisa ser simples e didática, especialmente para novos membros do time.',
        'A criação de um processo de onboarding é essencial para garantir a continuidade do sistema.',
        'Alinhamento constante com times técnicos é um dos principais fatores de sucesso em Design Systems.',
      ],
    },
    numbers: [
      { value: '+50%', label: 'redução no tempo', detail: 'de produção, revisão e QA de novas telas' },
      { value: '100+', label: 'componentes', detail: 'documentados e publicados no Figma' },
      { value: '1', label: 'designer', detail: 'mantendo o sistema após ganho de eficiência' },
    ],
  },
]

export function getCaseBySlug(slug: string): CaseData | undefined {
  return CASES.find((c) => c.slug === slug)
}
