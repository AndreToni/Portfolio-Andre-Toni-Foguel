export interface Work {
  id: string
  title: string
  description: string
  category: string
  image: string
  href: string
  /** Case em destaque — card largo no topo da lista, com selo e métricas */
  featured?: {
    label: string
    metrics: { value: string; label: string }[]
  }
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
