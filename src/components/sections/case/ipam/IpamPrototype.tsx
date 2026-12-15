'use client'

import type { FC } from 'react'
import { TarsPrototype } from '@/components/sections/case/tars/TarsPrototype'

const URL = '/prototypes/ipam/index.html'

/** Um fluxo por perfil: morador e animador usam o app de campo; o cientista, o painel de gestão */
const MODULES = [
  { id: 'morador', label: 'Morador (app de campo)' },
  { id: 'animador', label: 'Animador (app de campo)' },
  { id: 'cientista', label: 'Cientista (painel de gestão)' },
] as const

const SCREENS = Object.fromEntries(
  MODULES.map(({ id }) => {
    const url = `${URL}?perfil=${id}`
    return [id, { desktop: url, tablet: url, mobile: url }]
  })
)

/**
 * IpamPrototype — protótipo navegável do SOMUC (IPAM Amazônia).
 * O app de campo só existe no celular; o painel de gestão, em desktop, tablet e celular.
 */
export const IpamPrototype: FC = () => (
  <TarsPrototype
    screens={SCREENS}
    modules={MODULES}
    devices={['desktop', 'tablet', 'mobile']}
    moduleDevices={{ morador: ['mobile'], animador: ['mobile'] }}
    themes={false}
    url="painel.somuc.org.br"
    product="SOMUC"
    notice="O app de campo foi pensado para o celular, e o painel de gestão, para o computador. Aqui você vê os dois na versão mobile."
  />
)
