/**
 * balq.ts — case Balq (automação de pátio e múltiplos SKUs).
 * Renderizado por /trabalhos/automacao-patio, no mesmo layout do case TARS.
 */

import type { CaseHeroData } from '@/components/sections/case/CaseHero/CaseHero'

export const BALQ_SLUG = 'automacao-patio'

export const BALQ_HERO: CaseHeroData = {
  title: 'Automação de pátio e gestão de máquinas com múltiplos SKUs',
  subtitle:
    'Refatoração de produto para viabilizar um pitch estratégico e fechar um contrato enterprise.',
  category: 'AUTOMAÇÃO INDUSTRIAL · B2B',
  company: 'Balq',
  segment: 'Automação industrial',
  platform: 'Web · Tablet',
  year: '2024',
  role: 'Product Designer',
  kpi: 'O contrato com a Braskem foi fechado após o pitch, viabilizado diretamente pela solução construída.',
  coverImage: '/works/Banner-1.png',
  /* Capa desligada por enquanto: remova esta linha para exibir de novo */
  hideCover: true,
}

export const BALQ_NAV = [
  { id: 'contexto', label: 'Contexto' },
  { id: 'problema', label: 'Problema' },
  { id: 'abordagem', label: 'Abordagem' },
  { id: 'solucao', label: 'Solução' },
  { id: 'impacto', label: 'Impacto' },
  { id: 'evolucao', label: 'Evolução do projeto' },
  { id: 'aprendizados', label: 'Aprendizados' },
  { id: 'outros-projetos', label: 'Outros trabalhos' },
]

/** Problema: o que tornava a mudança difícil */
export const BALQ_CONSTRAINTS = [
  { title: 'Tempo', text: 'Duas sprints de 15 dias.' },
  { title: 'Usuários', text: 'Operadores com baixa familiaridade digital, muitos sem saber ler.' },
  { title: 'Ambiente', text: 'Testes no pátio, com barulho, interrupções e sem gravação.' },
  { title: 'Cultura', text: 'Parte dos operadores via o sistema como vigilância.' },
]

/** Abordagem: as duas jornadas mapeadas */
export const BALQ_PERSONAS = [
  { title: 'Operador', text: 'Associa SKUs às ordens de produção, pelo tablet.' },
  { title: 'Gestor', text: 'Acompanha a produção de todas as máquinas em tempo real.' },
]

/** Solução: as decisões que vieram dos testes no pátio */
export const BALQ_DECISIONS = [
  {
    title: 'Uma tela só',
    text: 'Todas as ordens de produção de uma máquina ficaram centralizadas no tablet, sem navegação extra.',
  },
  {
    title: 'Ícone e cor no lugar de texto',
    text: 'Botões maiores, com ícones, e cores para guiar a ação: vermelho para o irreversível, verde para sucesso, azul para informação e laranja para atenção.',
  },
  {
    title: 'Sobre a máquina, não sobre o operador',
    text: 'Workshops do time de Sucesso do Cliente mostraram aos operadores que o sistema acompanha as máquinas, não as pessoas.',
  },
]

/** Impacto: métricas no mesmo formato do case TARS (valor, título e texto) */
export const BALQ_METRICS = [
  { value: 'Braskem', title: 'cliente enterprise', text: 'Contrato fechado após o pitch. A nova lógica de SKUs virou a base dele.' },
  { value: '2 sprints', title: 'do problema ao pitch', text: 'Duas sprints de 15 dias entre a demanda e a funcionalidade pronta para o pitch.' },
  { value: '1º', title: 'framework de testes', text: 'O primeiro framework de testes com usuários da empresa, que virou o padrão para as evoluções do produto.' },
]

export const BALQ_LEARNINGS = [
  {
    title: 'O que funcionou',
    text: 'Testar no pátio, onde o que parecia claro no escritório deixava de funcionar.',
  },
  {
    title: 'O que eu faria diferente',
    text: 'Mapear o impacto sistêmico antes, e não adiar as microinterações.',
  },
]
