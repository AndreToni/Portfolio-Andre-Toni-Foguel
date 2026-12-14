import type { Work } from '@/types'

export const WORKS: Work[] = [
  {
    id: 'goodstorage-tars',
    title: 'Desenvolvimento de um sistema de back-office para Self Storage com Design potencializado por IA',
    description:
      'V1 de um ERP para centralizar os processos de back-office, com wireframes e IA no centro da validação das regras de negócio.',
    category: 'ERP · SELF STORAGE',
    image: '/works/work-05.webp',
    href: '/trabalhos/goodstorage-tars',
    featured: {
      label: 'Case em destaque',
      metrics: [
        { value: '75%', label: 'menos tempo por alteração de regra' },
        { value: '67%', label: 'menos rodadas de validação' },
        { value: '90%', label: 'menos dúvidas de alinhamento' },
      ],
    },
  },
  {
    id: 'automacao-patio',
    title: 'Automação de pátio e gestão de máquinas com múltiplos SKUs',
    description:
      'Refatoração de produto para viabilizar pitch estratégico e fechar contrato enterprise.',
    category: 'PRODUTO INDUSTRIAL · B2B',
    image: '/works/work-01.png',
    href: '/trabalhos/automacao-patio',
  },
  {
    id: 'planosfunerarios-mobile',
    title: 'Experiência digital para planos funerários multirregionais',
    description:
      'Estruturação de hub de acesso considerando regras por plano, estado e ano, com foco em uso mobile.',
    category: 'PLANOS FUNERÁRIOS · MOBILE',
    image: '/works/work-02.png',
    href: '/trabalhos/planosfunerarios-mobile',
  },
  {
    id: 'design-system-plataformas',
    title: 'Criação de Design System para múltiplos produtos digitais',
    description:
      'Padronização de tokens, componentes e governança para reduzir retrabalho e acelerar entregas de design e desenvolvimento.',
    category: 'ESCALA · EFICIÊNCIA',
    image: '/works/work-03.png',
    href: '/trabalhos/design-system-plataformas',
  },
  {
    id: 'sistemas-institucionais-campo',
    title: 'Reestruturação de coleta e gestão de dados em contexto de infraestrutura limitada',
    description:
      'Organização da arquitetura da informação e fluxos de navegação para apoiar tomada de decisão em contexto institucional.',
    category: 'SISTEMA INSTITUCIONAL · CAMPO',
    image: '/works/work-04.png',
    href: '/trabalhos/sistemas-institucionais-campo',
  },
]
