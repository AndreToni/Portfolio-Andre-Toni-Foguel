'use client'

import type { FC } from 'react'
import { TarsPrototype } from '@/components/sections/case/tars/TarsPrototype'

const URL = '/prototypes/prever/index.html'

/** Um fluxo por linha de produto do Angeplus */
const MODULES = [
  { id: 'hub', label: 'Hub de acesso' },
  { id: 'contratar', label: 'Contratação de planos' },
  { id: 'planos', label: 'Planos e pagamentos' },
  { id: 'saude', label: 'Saúde' },
  { id: 'clube', label: 'Clube de benefícios' },
] as const

const SCREENS = Object.fromEntries(
  MODULES.map(({ id }) => {
    const url = `${URL}?linha=${id}`
    return [id, { mobile: url, desktop: id === 'clube' ? `${url}&d=desktop` : url }]
  })
)

/**
 * PreverPrototype — protótipo navegável do Angeplus, com as telas do Figma.
 * O produto é mobile first: todas as linhas abrem no celular, e só o Clube tem
 * versão desktop (o painel de moderação dos anúncios).
 */
export const PreverPrototype: FC = () => (
  <TarsPrototype
    screens={SCREENS}
    modules={MODULES}
    devices={['mobile', 'desktop']}
    moduleDevices={{ hub: ['mobile'], contratar: ['mobile'], planos: ['mobile'], saude: ['mobile'] }}
    defaultDevice="mobile"
    themes={false}
    url="angeplus.com.br"
    product="Angeplus"
    baseWidth={{ mobile: 375 }}
    notice="O Clube de benefícios também tem um painel de moderação para desktop. Para vê-lo, acesse pelo computador."
  />
)
