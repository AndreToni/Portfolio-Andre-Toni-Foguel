'use client'

import type { FC } from 'react'
import { TarsPrototype } from '@/components/sections/case/tars/TarsPrototype'

const URL = '/prototypes/balq/index.html'

/** Entradas do protótipo: cada módulo abre uma tela; dentro dele, a navegação lateral leva às demais */
const MODULES = [
  { id: 'producao', label: 'Produção (gestor)' },
  { id: 'maquina', label: 'Máquina (operador)' },
  { id: 'opNew', label: 'Criar OP (múltiplos SKUs)' },
  { id: 'moldeNew', label: 'Criar molde' },
  { id: 'molde', label: 'Gestão do molde' },
  { id: 'paradas', label: 'Paradas de máquina' },
  { id: 'oee', label: 'Relatórios (OEE)' },
] as const

const screen = (tela?: string) => {
  const url = tela ? `${URL}?tela=${tela}` : URL
  return { desktop: url, tablet: url }
}

const SCREENS = {
  producao: screen(),
  maquina: screen('maquina'),
  opNew: screen('opNew'),
  moldeNew: screen('moldeNew'),
  molde: screen('molde'),
  paradas: screen('paradas'),
  oee: screen('oee'),
}

/**
 * BalqPrototype — protótipo navegável da Balq: múltiplas OPs (SKUs) por máquina, moldes,
 * paradas, linha do tempo da OP e relatórios.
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
