'use client'

import type { FC } from 'react'
import { TarsPrototype } from '@/components/sections/case/tars/TarsPrototype'

const URL = '/prototypes/balq/index.html'

/** Entradas do protótipo: a visão do gestor (grid de máquinas) e a do operador (uma máquina) */
const MODULES = [
  { id: 'producao', label: 'Produção (gestor)' },
  { id: 'maquina', label: 'Máquina (operador)' },
] as const

const SCREENS = {
  producao: { desktop: URL, tablet: URL },
  maquina: { desktop: `${URL}?tela=maquina`, tablet: `${URL}?tela=maquina` },
}

/**
 * BalqPrototype — protótipo navegável das telas de múltiplas OPs (SKUs) por máquina.
 * Mesmo modelo do protótipo do TARS, só com desktop e tablet (o produto não tinha versão mobile).
 */
export const BalqPrototype: FC = () => (
  <TarsPrototype
    screens={SCREENS}
    modules={MODULES}
    devices={['desktop', 'tablet']}
    themes={false}
    url="app.balq.com.br"
    product="Balq"
    baseWidth={{ tablet: 600 }}
    notice="A interface foi pensada para desktop e tablet. No celular, você vê a versão tablet; para ver o desktop, acesse pelo computador."
  />
)
