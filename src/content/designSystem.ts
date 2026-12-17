/**
 * designSystem.ts — case de Design System da Ferreri.
 * Renderizado por /trabalhos/design-system-plataformas, no mesmo layout dos cases em destaque.
 */

import type { CaseHeroData } from '@/components/sections/case/CaseHero/CaseHero'

export const DS_SLUG = 'design-system-plataformas'

export const DS_HERO: CaseHeroData = {
  title: 'Criação de Design System para múltiplos produtos digitais',
  subtitle:
    'Padronização de tokens, componentes e governança para que vários produtos fossem construídos sobre a mesma base, do Figma ao código.',
  category: 'DESIGN SYSTEM · ESCALA',
  company: 'Ferreri',
  segment: 'Prever',
  segmentLabel: 'Cliente principal',
  platform: 'Figma · Web · Mobile',
  year: '2022–2023',
  role: 'Product Designer',
  kpi: '−50% de dúvidas dos devs sobre componentes e 100% das telas novas feitas com o Design System.',
  coverImage: '/works/Banner-3.png',
  /* Capa desligada por enquanto: remova esta linha para exibir de novo */
  hideCover: true,
}

export const DS_NAV = [
  { id: 'contexto', label: 'Contexto' },
  { id: 'problema', label: 'Problema' },
  { id: 'abordagem', label: 'Abordagem' },
  { id: 'solucao', label: 'Solução' },
  { id: 'impacto', label: 'Impacto' },
  { id: 'evolucao', label: 'Evolução do projeto' },
  { id: 'aprendizados', label: 'Aprendizados' },
  { id: 'outros-projetos', label: 'Outros trabalhos' },
]

/** Problema: sintomas da falta de uma base comum */
export const DS_PROBLEMS = [
  { label: 'Redundância', text: '8 tipos de card e mais de 50 botões fazendo as mesmas funções.' },
  { label: 'Retrabalho', text: 'cada produto mantinha as próprias versões de componentes iguais.' },
  {
    label: 'Dúvidas constantes',
    text: 'sem padrão, os devs recorriam aos designers a todo momento para entender o comportamento de cada componente.',
  },
]

/** Abordagem: como o sistema evoluiu em paralelo aos produtos */
export const DS_PROCESS = [
  {
    title: 'Um tema por sprint',
    text: 'A cada sprint, um tópico do sistema era resolvido, sem prazo rígido e sem travar as entregas.',
  },
  {
    title: 'Governança antes de criar',
    text: 'Componentes fora do padrão eram discutidos com a liderança de design antes de existir: reaproveitar o que já havia ou criar algo novo.',
  },
  {
    title: 'Figma como fonte da verdade',
    text: 'A biblioteca no código espelhava 100% o que estava no Figma.',
  },
]

/** Solução: o que o sistema entregou */
export const DS_SOLUTIONS = [
  {
    title: 'Tokens e componentes separados',
    text: 'Cores, tipografia e espaçamentos em um arquivo, e os componentes em outro.',
  },
  {
    title: 'De 8 cards para 2',
    text: 'Dois modelos de card passaram a atender tudo, mudando só o conteúdo.',
  },
  {
    title: 'De mais de 50 botões para 12',
    text: 'As variações foram revisadas a partir do uso real nos produtos.',
  },
  {
    title: 'Biblioteca no código',
    text: 'Os devs passaram a usar os mesmos componentes do Figma.',
  },
]

/** Impacto: números do projeto no formato de métricas dos cases em destaque */
export const DS_METRICS = [
  { value: '−50%', text: 'dúvidas dos devs sobre componentes.' },
  { value: '100%', text: 'das telas novas criadas com cerca de 95% de componentes do Design System.' },
]

/** Evolução do projeto */
export const DS_EVOLUTION = [
  {
    title: 'Balq (Indigo Hive)',
    text: 'Design System de um produto industrial, pensado para operadores de fábrica.',
  },
  {
    title: 'Cogfy (Indigo Hive)',
    text: 'Início da estruturação do Design System de um SaaS de agentes de IA.',
  },
  {
    title: 'ERP de self-storage (levva)',
    text: 'O Design System virou a base dos wireframes gerados com IA, ligado aos componentes do Front-end.',
  },
]

/** Aprendizados */
export const DS_LEARNINGS = [
  {
    title: 'O que funcionou',
    text: 'Decidir antes de criar. O ritual com a liderança evitou que o sistema voltasse a acumular componentes duplicados.',
  },
  {
    title: 'O que eu faria diferente',
    text: 'Começaria mais simples. As primeiras versões dos tokens eram complexas demais e precisaram ser enxugadas.',
  },
]
