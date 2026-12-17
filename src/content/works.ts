import type { Work, WorkPreview } from '@/types'
import { TARS_V2_HERO } from '@/content/tarsV2'
import { DESIGN_IA_HERO, DESIGN_IA_SLUG } from '@/content/designIA'
import { PREVER_HERO, PREVER_SLUG } from '@/content/prever'
import { DS_HERO, DS_SLUG } from '@/content/designSystem'

const P = '/works/previews'

/** Pré-visualização no hover de cada card: as telas reais de cada case */
const PREVIEWS: Record<string, WorkPreview> = {
  tars: {
    device: 'desktop',
    url: 'tars.goodstorage.com.br',
    screens: ['orcamentos', 'contratos', 'workflows', 'locatarios'].map((n) => ({ src: `${P}/tars/${n}.webp` })),
  },
  ia: {
    device: 'desktop',
    url: 'localhost:3000',
    screens: ['contratos', 'orcamentos', 'locatarios'].map((n) => ({ src: `${P}/tars/${n}.webp` })),
    terminal: [
      'ler a história #4821 no Azure',
      '✓ 6 regras de negócio encontradas',
      'gerar wireframe com o Design System',
      '✓ tela de contratos pronta',
    ],
  },
  balq: {
    device: 'desktop',
    url: 'app.balq.com.br',
    screens: ['producao', 'oee', 'maquina', 'paradas'].map((n) => ({ src: `${P}/balq/${n}.webp` })),
  },
  prever: {
    device: 'phone',
    screens: [
      { src: `${P}/prever/planos.webp`, scroll: 46 },
      { src: `${P}/prever/saude.webp`, scroll: 46 },
      { src: `${P}/prever/clube.webp`, scroll: 46 },
      { src: `${P}/prever/carteirinha.webp` },
    ],
  },
  /* Ilustração da capa do DS no Figma: as camadas do sistema empilhadas.
     y = quanto cada camada sobe na vista explodida (% da altura) */
  ds: {
    device: 'stack',
    screens: [
      { src: `${P}/ds/layer-1.svg`, y: 0 },
      { src: `${P}/ds/layer-2.svg`, y: 5 },
      { src: `${P}/ds/layer-4.svg`, y: 10 },
      { src: `${P}/ds/layer-3.svg`, y: 10 },
      { src: `${P}/ds/layer-5.svg`, y: 18 },
    ],
  },
  ipam: {
    device: 'phone',
    screens: ['home', 'cover', 'list', 'notif'].map((n) => ({ src: `${P}/ipam/${n}.webp` })),
  },
}

export const WORKS: Work[] = [
  {
    id: 'goodstorage-tars',
    // Mesmo título e subtítulo da página do case
    title: TARS_V2_HERO.title,
    description: TARS_V2_HERO.subtitle,
    category: 'ERP · SELF STORAGE',
    href: '/trabalhos/goodstorage-tars',
    preview: PREVIEWS.tars,
    featured: {
      label: 'Case em destaque',
      metrics: [
        { value: '−75%', label: 'tempo por alteração' },
        { value: '−67%', label: 'rodadas de validação' },
        { value: '−90%', label: 'dúvidas de alinhamento' },
      ],
    },
  },
  {
    id: DESIGN_IA_SLUG,
    // Mesmo título e subtítulo da página do case
    title: DESIGN_IA_HERO.title,
    description: DESIGN_IA_HERO.subtitle,
    category: 'PROCESSO · IA APLICADA AO DESIGN',
    href: `/trabalhos/${DESIGN_IA_SLUG}`,
    preview: PREVIEWS.ia,
    featured: {
      label: 'Case em destaque',
      metrics: [
        // Mesmos números e títulos dos cards de Resultado do case
        { value: '6h → 2h', label: 'primeira versão em tela' },
        { value: '4h → 1h', label: 'por ajuste' },
        { value: '−90%', label: 'dúvidas de alinhamento' },
      ],
    },
  },
  {
    id: 'automacao-patio',
    title: 'Automação de pátio e gestão de máquinas com múltiplos SKUs',
    description:
      'Refatoração de produto para viabilizar pitch estratégico e fechar contrato enterprise.',
    category: 'PRODUTO INDUSTRIAL · B2B',
    href: '/trabalhos/automacao-patio',
    preview: PREVIEWS.balq,
  },
  {
    id: PREVER_SLUG,
    // Mesmo título e subtítulo da página do case
    title: PREVER_HERO.title,
    description: PREVER_HERO.subtitle,
    category: PREVER_HERO.category,
    href: `/trabalhos/${PREVER_SLUG}`,
    preview: PREVIEWS.prever,
  },
  {
    id: DS_SLUG,
    // Mesmo título e subtítulo da página do case
    title: DS_HERO.title,
    description: DS_HERO.subtitle,
    category: DS_HERO.category,
    href: `/trabalhos/${DS_SLUG}`,
    preview: PREVIEWS.ds,
  },
  {
    id: 'sistemas-institucionais-campo',
    title: 'Reestruturação de coleta e gestão de dados em contexto de infraestrutura limitada',
    description:
      'Organização da arquitetura da informação e fluxos de navegação para apoiar tomada de decisão em contexto institucional.',
    category: 'SISTEMA INSTITUCIONAL · CAMPO',
    href: '/trabalhos/sistemas-institucionais-campo',
    preview: PREVIEWS.ipam,
  },
]
