/**
 * designIA.ts — conteúdo do case "Do briefing ao Figma com IA supervisionada".
 * Renderizado por /trabalhos/design-com-ia. O fluxo das 8 etapas vem do
 * case TARS (TarsProcessFlow), com os dados em tars.ts.
 */

import type { CaseHeroData } from '@/components/sections/case/CaseHero/CaseHero'

export const DESIGN_IA_SLUG = 'design-com-ia'

export const DESIGN_IA_HERO: CaseHeroData = {
  title: 'Do briefing ao Figma com IA supervisionada',
  subtitle:
    'Nove meses construindo e refinando um processo de Design com IA para tirar o trabalho operacional do caminho e manter história, wireframe e Figma falando a mesma língua.',
  category: 'PROCESSO · IA APLICADA AO DESIGN',
  company: 'levva',
  keepCompanyCase: true,
  segmentLabel: 'Contexto',
  segment: 'IA no Design',
  year: '2026',
  role: 'Product Designer',
}

export const DESIGN_IA_NAV = [
  { id: 'contexto', label: 'Contexto' },
  { id: 'problema', label: 'Problema' },
  { id: 'abordagem', label: 'Abordagem' },
  { id: 'evolucao', label: 'Evolução' },
  { id: 'solucao', label: 'Solução' },
  { id: 'resultado', label: 'Resultado' },
  { id: 'aprendizados', label: 'Aprendizados' },
  { id: 'outros-projetos', label: 'Outros trabalhos' },
]

/** Evolução: os erros do caminho que moldaram o processo final */
export const DESIGN_IA_EVOLUTION = [
  {
    title: 'Uma IA que não seguia o Design System',
    text: 'No primeiro mês, os protótipos gerados erravam muito: a IA se perdia, ignorava o Design System e não mantinha consistência entre telas. A assertividade veio aos poucos, refinando instruções e contexto.',
  },
  {
    title: 'Um wireframe rápido, mas desconectado',
    text: 'No começo, os wireframes não usavam o Design System dos devs. O Front-end não conseguia reaproveitá-los e o cliente questionava elementos que não existiam no produto. Isso só mudou com a integração aos componentes do Front-end.',
  },
]

/** Solução: o que cada parte do fluxo garante */
export const DESIGN_IA_SOLUTION = [
  {
    title: 'Wireframe funcional a partir da história',
    text: 'A IA gera telas navegáveis a partir da história e dos componentes do Design System dos devs. O resultado é versionado e publicado em uma URL para o cliente validar.',
  },
  {
    title: 'Figma gerado do que já foi aprovado',
    text: 'Com wireframe e história aprovados, a IA monta o Figma com os componentes do projeto. Antes do handoff, eu confiro se tudo bate.',
  },
]

export const DESIGN_IA_METRICS = [
  { value: '4–6h → 1–2h', title: 'Primeira versão de uma história', text: 'O wireframe gerado por IA a partir da história e do Design System tangibilizava a solução em menos tempo e com mais assertividade.' },
  { value: '~4h → <1h', title: 'Ajustes', text: 'De ~4h de ajuste em alta fidelidade para menos de 1h nos wireframes com apoio de IA.' },
  { value: 'Minutos', title: 'Figma', text: 'Para gerar o Figma de uma história aprovada, a partir do wireframe.' },
  { value: '90%', title: 'Menos dúvidas de alinhamento', text: 'Entre histórias e especificações visuais.' },
]

export const DESIGN_IA_LEARNINGS = [
  {
    title: 'Processo antes de ferramenta',
    text: 'A IA gera mais valor dentro de um processo estruturado do que como atalho isolado.',
  },
  {
    title: 'O designer como elo',
    text: 'Automatizar o operacional não reduz o papel do designer. Ele vira o responsável pela coerência entre as áreas.',
  },
]

export const DESIGN_IA_NEXT_STEP = {
  title: 'Além da prototipação',
  text: 'O processo chegou até a prototipação, e daqui em diante as possibilidades ficam abertas. Dois caminhos ainda não explorados: testes de usabilidade com agentes simulando personas, antes da validação com o cliente, e o apoio da IA no handoff.',
}
