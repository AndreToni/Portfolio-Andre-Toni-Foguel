export interface Work {
  id: string
  title: string
  description: string
  category: string
  /** Foto do card — sem ela, o card usa a pré-visualização como imagem */
  image?: string
  href: string
  /** Case em destaque — card largo no topo da lista, com selo e métricas */
  featured?: {
    label: string
    metrics: { value: string; label: string }[]
  }
  /** Pré-visualização no hover: o produto rodando sobre um fundo escuro */
  preview?: WorkPreview
}

export interface WorkPreview {
  /** Moldura: celular, navegador ou camadas empilhadas (DS) */
  device: 'phone' | 'desktop' | 'stack'
  /** Endereço na barra do navegador */
  url?: string
  /**
   * Telas em sequência. scroll = quanto a tela rola no hover, em % da altura da imagem.
   * Nas camadas (stack): y = quanto a camada sobe na vista explodida, em %.
   */
  screens: { src: string; scroll?: number; y?: number }[]
  /** Linhas digitadas num terminal sobre o navegador (case de IA) */
  terminal?: string[]
}

export interface Area {
  id: string
  icon: string
  title: string
  description: string
  href: string
}

export interface ProcessStepData {
  number: string
  title: string
  description: string
}
