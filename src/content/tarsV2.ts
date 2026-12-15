/**
 * tarsV2.ts — versão atual (enxuta) do case TARS.
 * Renderizada por /trabalhos/goodstorage-tars. Reaproveita componentes e o
 * protótipo da versão legado (/trabalhos/goodstorage-tars-legado).
 */

import type { CaseHeroData } from '@/components/sections/case/CaseHero/CaseHero'

export const TARS_V2_HERO: CaseHeroData = {
  title: 'Design com IA para Self Storage',
  subtitle:
    'A substituição de um back-office legado, com regras de negócio e conexões entre áreas validadas no wireframe, antes da alta fidelidade.',
  category: 'ERP · SELF STORAGE',
  company: 'levva',
  keepCompanyCase: true,
  segment: 'Self Storage',
  platform: 'Web, tablet e mobile',
  year: '2026',
  role: 'Product Designer',
}

export const TARS_V2_NAV = [
  { id: 'contexto', label: 'Contexto' },
  { id: 'problema', label: 'Problema' },
  { id: 'abordagem', label: 'Abordagem' },
  { id: 'solucao', label: 'Solução' },
  { id: 'resultado', label: 'Resultado' },
  { id: 'evolucao', label: 'Evolução do projeto' },
  { id: 'aprendizados', label: 'Aprendizados' },
  { id: 'outros-projetos', label: 'Outros trabalhos' },
]

/** Problema: quem participou da construção e quem ficou de fora */
export const TARS_V2_PEOPLE = [
  {
    title: 'Quem participou',
    text: 'Os únicos interlocutores disponíveis eram os times do cliente.',
    chips: ['Tecnologia', 'Negócios'],
  },
  {
    title: 'Quem ficou de fora',
    text: 'Quem opera o sistema no dia a dia não participou da construção.',
    chips: ['Operação', 'Financeiro', 'Vendas', 'TI', 'Gestão', 'Retenção'],
  },
]

/** Abordagem: o caminho até o wireframe, em sequência */
export const TARS_V2_APPROACH = [
  { title: 'Desk research', text: 'Análise do material de briefing entregue no início do projeto.' },
  { title: 'Entrevistas exploratórias', text: 'Conversas com os times de TI e de negócios do cliente.' },
  { title: 'Brainstorm com a PO', text: 'Alinhamento das soluções antes de ir para o wireframe.' },
  { title: 'Wireframe navegável', text: 'As regras de negócio validadas pelo cliente antes da alta fidelidade.' },
]

export const TARS_V2_FINDINGS = [
  {
    title: 'Orçamentos, mais que um envio',
    text: 'A história previa uma ação simples: enviar um orçamento. No wireframe, ela se mostrou bem mais robusta. Era preciso criar, consultar e acompanhar cada orçamento, com conexões a outras partes do produto que a história não mostrava.',
  },
  {
    title: 'Contratos, um fluxo que eram dois',
    text: 'O plano era um fluxo único de gerar contrato. No wireframe, o cliente mostrou que o processo começava antes, no move-in, e continuava depois, na vida do contrato. Um fluxo virou dois fluxos separados: um de move-in e outro focado na vida do contrato.',
  },
]

export const TARS_V2_METRICS = [
  { value: '75%', title: 'menos tempo por alteração', text: 'De ~4h de ajuste em alta fidelidade para menos de 1h nos wireframes com apoio de IA.' },
  { value: '67%', title: 'menos rodadas de validação', text: 'De 5 a 6 rodadas de aprovação em alta fidelidade para cerca de 2, com as regras de negócio discutidas antes.' },
  { value: '90%', title: 'menos dúvidas de alinhamento', text: 'Entre histórias e especificações visuais, no desenvolvimento e na homologação.' },
  { value: '~1 sem.', title: 'de início antecipado', text: 'A Engenharia começava pelo wireframe aprovado, sem esperar toda a alta fidelidade.' },
]

/** Evolução do projeto: prazo e homologações */
export const TARS_V2_TIMELINE = [
  {
    title: 'Prazo revisto, time maior',
    text: 'O prazo inicial foi revisto e o time cresceu: o tamanho real do ERP só ficou claro quando as regras começaram a ser validadas.',
  },
  {
    title: 'Uma troca que não pesou na homologação',
    text: 'Nos módulos validados em homologação, os usuários-chave usaram a nova interface sem sentir a ruptura da troca de sistema. A confirmação definitiva só virá com o produto em operação, assim como os indicadores de negócio.',
  },
]

export const TARS_V2_LEARNINGS = [
  {
    title: 'O que funcionou',
    text: 'Sem acesso a quem opera, um wireframe navegável é a melhor pergunta que dá para fazer ao cliente.',
  },
  {
    title: 'O que eu faria diferente',
    text: 'Levaria pelo menos um usuário que opera o sistema para a validação dos wireframes.',
  },
]
