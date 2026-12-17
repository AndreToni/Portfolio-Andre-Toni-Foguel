/**
 * ipam.ts — case IPAM Amazônia (coleta e gestão de dados em campo).
 * Renderizado por /trabalhos/sistemas-institucionais-campo, no mesmo layout dos cases em destaque.
 */

import type { CaseHeroData } from '@/components/sections/case/CaseHero/CaseHero'

export const IPAM_SLUG = 'sistemas-institucionais-campo'

export const IPAM_HERO: CaseHeroData = {
  title: 'Reestruturação de coleta de dados em contexto de infraestrutura limitada',
  subtitle:
    'Organização da arquitetura da informação e dos fluxos para apoiar a tomada de decisão institucional.',
  category: 'SISTEMA INSTITUCIONAL · CAMPO',
  company: 'IPAM Amazônia',
  segment: 'Pesquisa ambiental',
  platform: 'Web · Mobile',
  year: '2023',
  role: 'Product Designer',
  kpi: 'O app foi para campo e substituiu 100% da coleta via Google Forms, com cada resposta rastreável até quem a enviou.',
  coverImage: '/works/Banner-4.png',
  /* Capa desligada por enquanto: remova esta linha para exibir de novo */
  hideCover: true,
}

export const IPAM_NAV = [
  { id: 'contexto', label: 'Contexto' },
  { id: 'problema', label: 'Problema' },
  { id: 'abordagem', label: 'Abordagem' },
  { id: 'solucao', label: 'Solução' },
  { id: 'impacto', label: 'Impacto' },
  { id: 'evolucao', label: 'Evolução do projeto' },
  { id: 'aprendizados', label: 'Aprendizados' },
  { id: 'outros-projetos', label: 'Outros trabalhos' },
]

/** Problema: as dores, listadas no texto da seção */
export const IPAM_PROBLEMS = [
  { label: 'Sem autoria', text: 'não havia como rastrear quem preenchia cada resposta.' },
  { label: 'Dados inconsistentes', text: 'informações divergentes para o mesmo contexto.' },
  { label: 'Consolidação manual', text: 'nenhuma visão central para análise.' },
  { label: 'Campo sem rede', text: 'acesso precário à internet nas unidades de conservação.' },
]

/** Abordagem: o caminho até o desenho, em sequência */
export const IPAM_PROCESS = [
  { title: 'Desk research', text: 'Análise dos formulários existentes e das informações levantadas com as pesquisadoras.' },
  { title: 'Entrevistas exploratórias', text: 'Conversas com as cientistas responsáveis pela gestão da coleta.' },
  { title: 'Brainstorm com a PO', text: 'Alinhamento das soluções antes de desenhar.' },
  { title: 'Sitemap por perfil', text: 'Fluxos e jornadas pré-alinhados e segmentados por tipo de usuário.' },
]

/** Problema: as personas envolvidas e as dores que cada uma sentia */
export const IPAM_PROFILES = [
  {
    title: 'Morador',
    text: 'Responde os formulários sobre a própria comunidade, muitas vezes sem conexão.',
    chips: ['Campo sem rede', 'Dados inconsistentes'],
  },
  {
    title: 'Animador',
    text: 'Técnico de campo que apoia os moradores no preenchimento.',
    chips: ['Sem autoria', 'Campo sem rede'],
  },
  {
    title: 'Cientista do IPAM',
    text: 'Acompanha e analisa os dados para apoiar as decisões do instituto.',
    chips: ['Sem autoria', 'Consolidação manual'],
  },
]

/** Evolução do projeto: o que o discovery revelou e como o contrato acompanhou */
export const IPAM_EVOLUTION = [
  {
    value: 'Dashboard',
    title: 'Revelado pelo discovery',
    text: 'O IPAM precisava de um lugar para acompanhar e validar os dados. O app ficou no celular, onde está o campo, e a gestão ganhou um painel desktop, onde está a análise.',
    highlight: true,
  },
  {
    value: '2 → 3 meses',
    title: 'Contrato expandido',
    text: 'Negociei a expansão do contrato. Enquanto o app era construído, um novo edital cobriu o tempo e o valor do painel.',
    highlight: true,
  },
]

export const IPAM_SOLUTIONS = [
  { title: 'Login obrigatório', text: 'Toda resposta passou a ter remetente, e acabaram as duplicidades.' },
  { title: 'Campos obrigatórios', text: 'Padronizaram as informações enviadas.' },
  { title: 'Envio offline', text: 'O formulário fica na fila e é enviado quando há conexão.' },
  { title: 'Painel de gestão', text: 'Visão consolidada para os cientistas analisarem os dados.' },
]

/** Impacto: números do projeto no formato de métricas dos cases em destaque */
export const IPAM_METRICS = [
  { value: '100%', title: 'da coleta pelo app', text: 'A coleta passou a ser feita pelo app, no lugar do Google Forms.' },
  { value: '100%', title: 'de aderência', text: 'Os principais formulários de coleta foram levados para o app.' },
  { value: '2', title: 'plataformas entregues', text: 'Um app para o trabalho de campo e um painel de gestão para a análise.' },
]
