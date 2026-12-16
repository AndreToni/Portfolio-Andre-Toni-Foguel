/**
 * prever.ts — case Prever (planos funerários multirregionais).
 * Renderizado por /trabalhos/planos-funerarios, no mesmo layout dos cases em destaque.
 * Substitui o case antigo (/trabalhos/planosfunerarios-mobile) nos cards da home.
 */

import type { CaseHeroData } from '@/components/sections/case/CaseHero/CaseHero'

export const PREVER_SLUG = 'planos-funerarios'

export const PREVER_HERO: CaseHeroData = {
  title: 'Experiência digital para planos funerários multirregionais',
  subtitle:
    'Estruturação, em um só produto, dos serviços antes prestados no balcão e por telefone: planos, pagamentos, saúde, benefícios e funerárias.',
  category: 'PLANOS FUNERÁRIOS · WEB APP',
  company: 'Ferreri',
  segment: 'Prever',
  segmentLabel: 'Cliente',
  platform: 'Web App · Mobile first',
  year: '2022–2024',
  role: 'Product Designer',
  kpi: '90% dos assinantes ativos passaram a usar o ambiente digital.',
  coverImage: '/works/Banner-2.png',
}

export const PREVER_NAV = [
  { id: 'contexto', label: 'Contexto' },
  { id: 'problema', label: 'Problema' },
  { id: 'abordagem', label: 'Abordagem' },
  { id: 'solucao', label: 'Solução' },
  { id: 'impacto', label: 'Impacto' },
  { id: 'evolucao', label: 'Evolução do projeto' },
  { id: 'aprendizados', label: 'Aprendizados' },
  { id: 'outros-projetos', label: 'Outros trabalhos' },
]

/** Problema: o que tornava o balcão difícil de levar para o digital */
export const PREVER_PROBLEMS = [
  { label: 'Muitas frentes', text: 'funerário, saúde, pets e clube de benefícios.' },
  { label: 'Regras por estado', text: 'produtos, benefícios e termos diferentes no PR, em SC e no RS.' },
  { label: 'Planos por ano', text: 'assinantes antigos e novos com direitos diferentes.' },
  {
    label: 'Sem time mobile',
    text: 'não havia desenvolvedores para apps nativos, então a solução precisava nascer no navegador.',
  },
]

/** Problema: quem usava o produto e as dores de cada um */
export const PREVER_PROFILES = [
  {
    title: 'Assinante',
    text: 'Titular do plano, com 50 anos ou mais. Muitas vezes com mobilidade reduzida pela saúde ou pela pandemia, evitava se deslocar até o balcão.',
    chips: ['Baixa mobilidade', 'Dependência do balcão'],
  },
  {
    title: 'Filho responsável',
    text: 'Entre 35 e 45 anos, administrava o plano dos pais, mas sem tempo para ir à unidade física ou ligar para a central.',
    chips: ['Falta de tempo', 'Gestão do plano de outra pessoa'],
  },
]

/** Abordagem: o caminho do balcão até a tela */
export const PREVER_PROCESS = [
  {
    title: 'Desk research',
    text: 'Mapeamento dos serviços a partir dos materiais e das informações enviados pela Prever.',
  },
  {
    title: 'Brainstorm com as lideranças',
    text: 'Fluxos e ideias de cada serviço fundamentados com o tech lead, a liderança de produto e a de design da Ferreri.',
  },
  {
    title: 'Fluxogramas',
    text: 'As jornadas foram desenhadas em fluxogramas para alinhar o time técnico e validar as idas e vindas no produto antes de qualquer decisão.',
  },
  {
    title: 'Mobile first, no navegador',
    text: 'Como a maior parte dos acessos vinha do celular, o produto foi desenhado para o uso mobile, mas pelo navegador.',
  },
  {
    title: 'Validação com o negócio',
    text: 'Sem acesso direto aos usuários, as propostas eram validadas em rodadas com o time de negócios da Prever.',
  },
]

/** Solução: os serviços que passaram do balcão para o digital */
export const PREVER_SOLUTIONS = [
  {
    title: 'Hub de acesso',
    text: 'O assinante entra com o e-mail do plano e vê só o que é dele, inclusive quando é dependente no plano de um familiar.',
  },
  { title: 'Boletos e pagamentos', text: 'Boletos e métodos de pagamento do plano, sem passar pelo balcão.' },
  { title: 'Plano de saúde', text: 'O Prever Saúde no produto, com consulta à rede por região.' },
  {
    title: 'Clube de benefícios',
    text: 'Projeto que conduzi do início ao fim, com os benefícios de cada plano e estado.',
  },
  { title: 'Funerárias', text: 'A rede de funerárias parceiras na região do assinante.' },
]

/** Impacto: números do projeto no formato de métricas dos cases em destaque */
export const PREVER_METRICS = [
  { value: '90%', text: 'dos assinantes ativos no ambiente digital.' },
  { value: '3 estados', text: 'atendidos: PR, SC e RS.' },
  { value: '2 lojas', text: 'App Store e Google Play, derivadas do mesmo produto.' },
]

/** Evolução do projeto */
export const PREVER_EVOLUTION = [
  {
    title: 'Do navegador para as lojas',
    text: 'Para chegar à App Store e ao Google Play, aproveitamos o que já existia: o produto mobile first virou um web app, sem precisar de um time mobile.',
  },
  {
    title: 'Planos unificados',
    text: 'Participei da proposta de unificar os planos físicos e online, negociada entre as lideranças da Ferreri e da Prever.',
  },
]

/** Aprendizados */
export const PREVER_LEARNINGS = [
  {
    title: 'O que funcionou',
    text: 'Validar as jornadas em fluxogramas, dentro de casa e com o cliente, antes de decidir qualquer tela.',
  },
  {
    title: 'O que eu levo',
    text: 'Quem usa nem sempre é quem contrata. Os filhos que cuidavam do plano dos pais mostraram que o digital precisava funcionar para os dois.',
  },
]
