/**
 * tars.ts — conteúdo da versão legado do case TARS (GoodStorage).
 * Renderizado por /trabalhos/goodstorage-tars-legado (fora dos buscadores).
 * A versão atual do case vive em tarsV2.ts e responde por /trabalhos/goodstorage-tars.
 */

import type { CaseHeroData } from '@/components/sections/case/CaseHero/CaseHero'

export const TARS_SLUG = 'goodstorage-tars'

/** Página legado: versão longa do case, mantida para consulta (seção de IA em #ia) */
export const TARS_LEGACY_HREF = '/trabalhos/goodstorage-tars-legado'

export const TARS_HERO: CaseHeroData = {
  title: 'Design com IA para Self Storage',
  subtitle:
    'A primeira versão de um sistema que centraliza o back-office e prepara a operação para crescer, equilibrando velocidade, qualidade e decisões de Design.',
  category: 'ERP · SELF STORAGE',
  kpiLabel: 'Resultado esperado',
  kpi: 'Desenvolver uma plataforma de back-office integrada para gestão operacional do setor de Self Storage, centralizando processos e criando uma estrutura tecnológica preparada para sustentar a expansão do negócio.',
  company: 'levva',
  keepCompanyCase: true,
  segment: 'Self Storage',
  platform: 'Web · Tablet · Mobile',
  year: '2026',
  role: 'Product Designer',
}

export const TARS_NAV = [
  { id: 'imersao', label: 'Imersão' },
  { id: 'escopo', label: 'Escopo de atuação' },
  { id: 'estrategia', label: 'Estratégia' },
  { id: 'angulo', label: 'Ângulo de entrada' },
  { id: 'solucao', label: 'Solução' },
  { id: 'ia', label: 'Experimentação com IA' },
  { id: 'impacto', label: 'Impacto' },
  { id: 'planejamento', label: 'Evolução do planejamento' },
  { id: 'aprendizados', label: 'Aprendizados' },
  { id: 'outros-projetos', label: 'Outros trabalhos' },
]

/* ─── Escopo ─── */
export const TARS_SCOPE = [
  { label: 'Contratos', text: 'construção de fluxos de contratos e minutas contratuais.' },
  { label: 'Operação', text: 'processos de Moving, incluindo Move-in e Move-out.' },
  {
    label: 'Dados mestres',
    text: 'estruturação de cadastros e informações fundamentais do produto, incluindo produtos, locatários, leads, campanhas, seguros e blacklist.',
  },
  { label: 'Comercial', text: 'construção de orçamentos.' },
  { label: 'Área do locatário', text: 'experiências relacionadas ao cadastro e às informações dos locatários.' },
  { label: 'Governança', text: 'construção de workflows de aprovação com diferentes níveis de autorização.' },
]

/* ─── Diagrama de requisitos ─── */
export type TarsArea = 'users' | 'vendas' | 'ret' | 'op' | 'fin'

export const TARS_AREAS: Record<TarsArea, { label: string; color: string }> = {
  users: { label: 'Gestão de users', color: '#8B5CF6' },
  vendas: { label: 'Vendas', color: '#FFC53D' },
  ret: { label: 'Retenção', color: '#FF9A3D' },
  op: { label: 'Operação', color: '#F545B5' },
  fin: { label: 'Financeiro', color: '#F2461F' },
}

export const TARS_MODULES: { area: TarsArea; title: string; capabilities: string[] }[] = [
  { area: 'users', title: 'Gestão de usuários', capabilities: ['Cadastrar Usuários', 'Consultar Usuários', 'Editar Usuários', 'Bloquear Usuários', 'Vincular Perfil ao Usuário'] },
  { area: 'users', title: 'Autenticação e Autorização', capabilities: ['Autenticação via Microsoft Entra ID', 'Autorização Component Level', 'Autorização Field-Level', 'Autorização Coarse-Grained', 'Motor de Políticas (PDP)', 'Controle RBAC/ABAC', 'Controle RBAC', 'Conexão com Grupos Azure'] },
  { area: 'users', title: 'Gestão de perfil de acessos', capabilities: ['Criar perfil de acesso', 'Editar perfil de acesso', 'Excluir perfil de acesso', 'Vincular Domínios ao Perfil', 'Conexão com Grupos Azure', 'Interface Intuitiva de Gestão'] },
  { area: 'vendas', title: 'Gestão de Vendas (Leads e Negociações)', capabilities: ['Gestão de Leads e Prospects', 'Funil de Negociação', 'Orçamentos e Propostas', 'Gestão de Reservas', 'Integração com CRM', 'Histórico 360° do Lead', 'Integração com Gestão de Contratos', 'Relatórios e BI Comercial'] },
  { area: 'vendas', title: 'Gestão de Locatários', capabilities: ['Cadastro e Identificação', 'Gestão Documental', 'Histórico e Rastreamento', 'Ocorrências e Comunicações', 'Controle de Acesso e Blacklist', 'Movimentações dos Contratuais', 'Visualização e Experiência do Usuário', 'Integrações'] },
  { area: 'vendas', title: 'Gestão de Controles', capabilities: ['Motor de Move-in (Entrada de Contrato)', 'Gestão Contratual e Documental', 'Gestão Financeira e Integrações', 'Motor de Move-out (Saída e Encerramento)', 'Renovação, Revisão e Requeste', 'Gestão de Garantias e Seguros', 'Relacionamento e Ocorrências', 'Integrações Principais'] },
  { area: 'vendas', title: 'Gestão de Espaços · Atributos', capabilities: ['Atributos do Produto (Box)', 'Atributos de Localização e Acesso', 'Atributos de Loja/Unidade', 'Cadastro e Manutenção de Atributos', 'Consulta Avançada e Filtros', 'Regras de Tarifação por Atributos', 'Gestão de Mapas e Visualização Interativa', 'Integrações'] },
  { area: 'vendas', title: 'Gestão de Espaços · Disponibilidade', capabilities: ['Gestão de Disponibilidade e Status', 'Integração com Manutenção', 'Unificação e Desmembramento', 'Gestão de Bloqueios e Leilões', 'Relatórios e Indicadores', 'Usabilidade e Segurança'] },
  { area: 'vendas', title: 'Gestão de Inadimplência', capabilities: ['Abandono de Bens', 'Fluxos Jurídicos e Contábeis', 'Histórico e Rastreabilidade', 'Centralização e Controle de Inadimplentes', 'Régua de Cobrança Automatizada', 'Integrações com Sistemas Externos', 'Fluxo de Cobranças e Baixa de Contratos', 'Acordos e Parcelamentos', 'Leilões e Destinação de Bens'] },
  { area: 'ret', title: 'Gestão de Negociação e Retenção', capabilities: ['Avisos de Move-out', 'Gestão de Renegociação e Retenção', 'Controle Operacional e Auditoria', 'Fluxos Automatizados com IA e Chatbot'] },
  { area: 'ret', title: 'Gestão de Programas de Fidelidade e Recompensas', capabilities: ['Cadastro e Parametrização de Programas', 'Motor de Pontuação e Comportamento', 'Gestão de Recompensas e Benefícios', 'Sistema de Indicações (Member Get Member)', 'Área do Cliente (Meu Espaço)', 'Gestão e Auditoria', 'Integrações'] },
  { area: 'ret', title: 'Gestão de Promoções, Cupons e Descontos', capabilities: ['Catálogo de Promoções e Cupons', 'Tipos de Desconto', 'Fluxo de Aprovação', 'Controle de Permutas e Cortesias', 'Regras e Políticas de Aplicação', 'Rastreabilidade e Auditoria', 'Integrações'] },
  { area: 'fin', title: 'Gestão de Precificação', capabilities: ['Motor de Precificação Inteligente', 'Benchmarking e Coleta de Dados de Concorrência', 'Indicadores e Painéis Analíticos', 'Gestão de Tarifário e Cupons', 'Gestão de Alçadas e Aprovações', 'Cultura de Receita e Incentivos', 'Gestão de Latência e Orçamentária'] },
  { area: 'fin', title: 'Gestão Financeira', capabilities: ['Controle de Movimentações Especiais', 'Métodos de Pagamento', 'Integrações', 'Faturamento Automatizado', 'Gestão de Recebimentos', 'Conciliação e Integração Contábil', 'Fluxo de Descontos, Requestes e Renegociação', 'Extratos e Relatórios Financeiros', 'Gestão de Pagamentos e Cancelamentos'] },
  { area: 'op', title: 'Gestão Operacional de Loja', capabilities: ['Gestão de Relacionamento Operacional', 'Dashboards e Relatórios', 'Gestão de Zeladoria', 'Gestão Comercial Operacional', 'Gestão Administrativa', 'Gestão de Sinistros', 'Painel de Gestão Operacional', 'Checklists Digitais', 'Motor de Lock-Check', 'Automação Documental', 'Inventário e Controle de Itens'] },
]

/* ─── Estratégia ─── */
export const TARS_STRATEGY = [
  {
    title: 'Validação antecipada',
    text: 'Transformar wireframes em instrumentos de investigação e validação das regras de negócio, reduzindo o custo de alterações antes da construção das interfaces finais.',
  },
  {
    title: 'Eficiência operacional',
    text: 'Alcançada com IA: incorporada à produção de artefatos, documentação e wireframes, reduzindo atividades operacionais e direcionando mais tempo para decisões de produto.',
  },
  {
    title: 'Integração entre áreas',
    text: 'Aproximar Design e Produto para garantir consistência entre histórias, especificações visuais e implementação.',
  },
]

/* ─── Fluxo do processo de Design com IA ─── */
export interface FlowPhase { id: string; label: string; x: number; w: number; color: string }
export interface FlowNode {
  id: string
  phase: string
  x: number
  y: number
  w: number
  /** Posiciona o nó abaixo de outro nó da mesma coluna (topo calculado após medir) */
  below?: string
  gap?: number
  /** Alinha o topo com outro nó */
  alignWith?: string
  tag: string
  title: string
  text: string
  chips?: string[]
  steps?: string[]
  validates?: { ok: string; ko: string }
  extra?: string
  note?: string
}

export const TARS_FLOW_PHASES: FlowPhase[] = [
  { id: 'p1', label: 'Descoberta', x: 16, w: 560, color: '#C9A27E' },
  { id: 'p2', label: 'Estruturação', x: 600, w: 290, color: '#9AA0A6' },
  { id: 'p3', label: 'Preparação', x: 914, w: 330, color: '#F545B5' },
  { id: 'p4', label: 'Wireframe', x: 1268, w: 330, color: '#4FD1C5' },
  { id: 'p5', label: 'Deploy e versionamento', x: 1622, w: 300, color: '#4ADE80' },
  { id: 'p6', label: 'Validação e refino', x: 1946, w: 640, color: '#FF9A3D' },
  { id: 'p7', label: 'Entrega de valor', x: 2610, w: 300, color: '#38BDF8' },
  { id: 'p8', label: 'Acompanhamento', x: 2934, w: 300, color: '#E5E5E5' },
]

/** Visão macro do processo: uma linha por fase, com o que teve IA sob supervisão */
export const TARS_FLOW_MACRO: { phase: string; text: string; ai: boolean }[] = [
  { phase: 'p1', text: 'Fontes do cliente e pesquisa reunidas em um contexto central do módulo.', ai: true },
  { phase: 'p2', text: 'Sitemap com as telas, os agrupadores e os caminhos da solução.', ai: true },
  { phase: 'p3', text: 'Benchmark de componentes e referência a módulos existentes, quando preciso.', ai: true },
  { phase: 'p4', text: 'Wireframe funcional a partir da história no Azure e do Design System.', ai: true },
  { phase: 'p5', text: 'Versão no GitHub e URL de teste para validação remota com o cliente.', ai: true },
  { phase: 'p6', text: 'Cliente valida as regras; os ajustes voltam para a história e o wireframe.', ai: true },
  { phase: 'p7', text: 'Wireframe e história aprovados viram o arquivo final no Figma.', ai: true },
  { phase: 'p8', text: 'Acompanhamento de front-end e QA, preservando o contexto da entrega.', ai: false },
]

export const TARS_FLOW_NODES: FlowNode[] = [
  { id: 'fontes', phase: 'p1', x: 36, y: 64, w: 250, tag: 'Entrada', title: 'Fontes de conhecimento', text: 'Transcrições, briefing e legado reúnem o contexto do módulo antes de começar e alimentam as próximas etapas.', chips: ['Transcrições', 'Briefing PDF', 'Legado'], note: 'Design System + Claude Code: pasta do módulo vinculada ao Design System, com componentes, documentação e contexto acessíveis durante todo o projeto.' },
  { id: 'pesq', phase: 'p1', x: 306, y: 64, w: 250, tag: 'Descoberta', title: 'Pesquisa secundária', text: 'Assimilar e organizar as fontes em um contexto central, antes de explorar soluções.', note: 'BMAD: metodologia que centraliza informações do projeto e mantém o contexto contínuo no Claude Code.' },
  { id: 'sitemap', phase: 'p2', x: 620, y: 64, w: 250, tag: 'Estrutura', title: 'Sitemap da solução', text: 'Fluxograma macro das telas: quais telas compõem a solução, os agrupadores, de onde sai e para onde vai.', steps: ['Modelo local: Claude Code com o contexto das etapas anteriores consolida o primeiro sitemap.', 'Refinamento visual: a partir do modelo, o Claude gera o PNG do sitemap.', 'Fluxograma no FigJam: a IA do Figma constrói o fluxograma para a equipe usar e refinar.'] },
  { id: 'ponto', phase: 'p3', x: 942, y: 64, w: 274, tag: 'Pré-etapa', title: 'Ponto de entrada', text: 'A partir do Sitemap. Segue direto para o Wireframe ou toma uma rota de preparação.' },
  { id: 'bench', phase: 'p3', x: 942, y: 0, below: 'ponto', gap: 100, w: 274, tag: 'Benchmark', title: 'Benchmark + criar componente', text: 'Pesquisa de componentes não contemplados no Design System atual.', steps: ['Solicitar benchmark de componentes fora do Design System', 'Escolher componente, criar na biblioteca do Design System e documentar', 'Usar o componente criado na tela do wireframe'] },
  { id: 'ref', phase: 'p3', x: 942, y: 0, below: 'bench', gap: 96, w: 274, tag: 'Criar módulo', title: 'Referência a módulos existentes', text: 'Para alterações que impactam módulos já criados.', steps: ['Referenciar o código do último commit + o chat anterior', 'Duplicar o arquivo para versionamento (original intacto)', 'Usar insumos do módulo anterior como contexto'] },
  { id: 'wire', phase: 'p4', x: 1288, y: 64, w: 290, tag: 'Wireframe', title: 'Wireframe com IA', text: 'Claude Code constrói HTML/JS a partir da história no Azure, com Design System, briefing, sitemap e contexto. O wireframe valida a funcionalidade.', note: 'Base: história no Azure + contexto central + Design System. Front-end HTML/JS conectado ao repositório GitHub.' },
  { id: 'deploy', phase: 'p5', x: 1642, y: 64, w: 260, tag: 'Deploy', title: 'Versionamento e publicação', text: 'Wireframe pronto: versionar o código no GitHub e publicar uma URL de teste para validação remota com o cliente.', steps: ['Commit e push no GitHub', 'Versão descritiva das alterações', 'Deploy da URL de teste'], note: 'O versionamento permite voltar a qualquer versão e a URL permite validação assíncrona com stakeholders.' },
  { id: 'v1', phase: 'p6', x: 1966, y: 64, w: 280, tag: '6.1 Validação', title: 'Validação com o cliente', text: 'Cliente valida as regras de negócio no wireframe publicado, em 0 a N rodadas, com ajustes segundo sua aprovação.', validates: { ok: 'regras de negócio, navegação e hierarquia, comportamento funcional, informações em tela.', ko: 'impacto direto na história; ajustes de regras, navegação e wireframe.' } },
  { id: 'v2', phase: 'p6', x: 1966, y: 0, below: 'v1', gap: 80, w: 280, tag: '6.2 Refino', title: 'Refinamento da solução', text: 'Registrar o feedback do cliente e criar os impactos na história e/ou no wireframe.' },
  { id: 'v3', phase: 'p6', x: 1966, y: 0, below: 'v2', gap: 80, w: 280, tag: '6.3 Refino', title: 'Alteração na história', text: 'Claude Code faz o DE/PARA entre o wireframe atualizado e a história no Azure. O relatório de divergências orienta a atualização da história e os reflexos no Figma.' },
  { id: 'v4', phase: 'p6', x: 2286, y: 0, alignWith: 'v3', w: 280, tag: '6.4 Refino', title: 'Alteração de wireframe', text: 'Designer + Claude Code ajustam o HTML/JavaScript no front-end com componentes do Design System.' },
  { id: 'entrega', phase: 'p7', x: 2630, y: 64, w: 260, tag: '7 Entrega', title: 'Desdobramento no Figma', text: 'Somente wireframe + história aprovados. Claude Code lê o wireframe e a documentação do Design System e monta o arquivo Figma com componentes e convenções do projeto.', note: 'Ordem explícita: desktop → tablet → mobile, validando o comportamento antes de avançar.', extra: 'Conferência funcional: wireframe = Figma = história Azure. Divergências são corrigidas antes do handoff.' },
  { id: 'acomp', phase: 'p8', x: 2954, y: 64, w: 260, tag: '8 Acompanhamento', title: 'Acompanhamento da entrega', text: 'O designer acompanha front-end e QA, esclarece dúvidas e preserva o contexto durante a entrega.', note: 'Fonte de verdade e referência de conhecimento do produto para os dois times.' },
]

/* ─── Ângulo de entrada ─── */
/** Problemas e limitações do projeto */
export const TARS_ANGLE_PROBLEMS = [
  {
    title: 'Conhecimento desatualizado e ausência de Discovery contínuo',
    text: 'Sem acesso aos Key Users, as histórias partiam das bases desatualizadas do início do projeto. Por isso, os wireframes viraram o meio de investigar e consolidar as regras de negócio antes das interfaces finais.',
  },
  {
    title: 'Transição de Product Owner',
    text: 'A nova Product Owner chegou com o projeto em andamento e ainda sem visibilidade do histórico das decisões. Nos quatro meses finais, construímos e refinamos as histórias lado a lado, no dia a dia, incorporando às especificações os padrões de Design já consolidados.',
  },
]

/** Resposta de Design aos problemas — exibida como destaque */
export const TARS_ANGLE_HIGHLIGHT = {
  title: 'Contexto compartilhado e integração entre disciplinas',
  text: 'Virei referência no projeto para Desenvolvimento e QA, resolvendo dúvidas sobre histórias, layouts, fluxos e regras de negócio, e acionando a Product Owner só quando era preciso escalar.',
}

/* ─── Impacto ─── */
export const TARS_METRICS = [
  { value: '75%', label: 'Menos tempo por alteração', detail: 'De ~4h de ajuste em alta fidelidade para menos de 1h nos wireframes com apoio de IA.' },
  { value: '67%', label: 'Menos rodadas de validação', detail: 'De 5 a 6 rodadas de aprovação em alta fidelidade para cerca de 2, com as regras de negócio discutidas antes.' },
  { value: '90%', label: 'Menos dúvidas de alinhamento', detail: 'Entre histórias e especificações visuais, no desenvolvimento e na homologação.' },
  { value: '~1 sem.', label: 'Início antecipado', detail: 'A Engenharia começava pelo wireframe aprovado, sem esperar toda a alta fidelidade.' },
]

/* ─── Aprendizados ─── */
export const TARS_LEARNINGS = [
  { label: 'Adaptabilidade', text: 'processos de Design precisam responder às restrições e à maturidade do contexto, em vez de seguir fluxos rígidos.' },
  { label: 'Validação antecipada', text: 'wireframes podem funcionar como instrumentos de investigação e consolidação de regras de negócio, não apenas como representações preliminares de interface.' },
  { label: 'Integração', text: 'a proximidade entre Design, Produto e Engenharia é fundamental para preservar a consistência do conhecimento.' },
  { label: 'Automação', text: 'IA gera mais valor quando integrada a um processo estruturado, com contexto, referências e critérios de validação.' },
  { label: 'Pensamento estratégico', text: 'automatizar atividades operacionais libera esforço para decisões de produto e problemas complexos.' },
  { label: 'Continuidade do conhecimento', text: 'a atuação transversal de Design preserva decisões e reduz a perda de contexto entre etapas.' },
]
