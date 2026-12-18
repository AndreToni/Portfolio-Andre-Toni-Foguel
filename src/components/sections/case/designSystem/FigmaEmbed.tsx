'use client'

import { type FC, useState } from 'react'
import { FileText, Layers } from '@/components/ui/Icon/Icon'
import { Select } from '@/components/sections/case/tars/TarsPrototype'
import proto from '@/components/sections/case/tars/TarsPrototype.module.css'
import styles from './FigmaEmbed.module.css'

const FILE_URL = 'https://embed.figma.com/design/hzJ9DkIxJeO1M0I5BHyHXM/Design-System'

/** Páginas do arquivo, na ordem do Figma, agrupadas como no painel de páginas */
const SECTIONS = [
  {
    id: 'inicio',
    label: 'Início',
    pages: [
      { id: '0:1', label: 'Capa' },
      { id: '4:163', label: 'Como usar' },
    ],
  },
  {
    id: 'fundacoes',
    label: 'Fundações',
    pages: [
      { id: '4:166', label: 'Primitives' },
      { id: '4:167', label: 'Color' },
      { id: '4:168', label: 'Typography' },
      { id: '4:169', label: 'Spacing' },
      { id: '4:170', label: 'Border & Radius' },
      { id: '4:171', label: 'Shadows' },
      { id: '4:172', label: 'Icons' },
    ],
  },
  {
    id: 'componentes',
    label: 'Componentes',
    pages: [
      { id: '4:175', label: 'Button' },
      { id: '4:176', label: 'Text Field' },
      { id: '4:177', label: 'Checkbox' },
      { id: '4:178', label: 'Radio' },
      { id: '4:179', label: 'Switch' },
      { id: '4:180', label: 'Badge' },
      { id: '4:181', label: 'Alert' },
      { id: '17:59', label: 'Avatar' },
      { id: '17:60', label: 'Card' },
      { id: '17:61', label: 'Modal' },
      { id: '17:62', label: 'Progress Bar' },
      { id: '17:63', label: 'Select' },
      { id: '17:64', label: 'Tabs' },
      { id: '17:65', label: 'Tooltip' },
    ],
  },
]

const embedUrl = (nodeId: string) =>
  `${FILE_URL}?node-id=${nodeId.replace(':', '-')}&embed-host=tonifoguel&footer=false&page-selector=false`

/**
 * FigmaEmbed — o arquivo do Design System no embed oficial do Figma, na mesma
 * moldura do protótipo navegável. Seção e Página trocam a página aberta no embed;
 * dentro dele dá para dar zoom e mover o canvas.
 */
export const FigmaEmbed: FC = () => {
  const [sectionId, setSectionId] = useState(SECTIONS[0].id)
  const section = SECTIONS.find((s) => s.id === sectionId)!
  const [pageId, setPageId] = useState(section.pages[0].id)
  const page = section.pages.find((p) => p.id === pageId) ?? section.pages[0]

  const changeSection = (id: string) => {
    setSectionId(id)
    setPageId(SECTIONS.find((s) => s.id === id)!.pages[0].id)
  }

  return (
    <figure className={proto.Proto}>
      <figcaption className={proto.Proto__Header}>
        <div className={`${proto.Proto__HeaderText} ${styles.Figma__HeaderText}`}>
          <span className={proto.Proto__Label}>Design System navegável</span>
          <span className={proto.Proto__Title}>Um Design System próprio, para explorar</span>
          <span className={styles.Figma__Caption}>
            O sistema da Ferreri é confidencial e não pode ser exibido. Para mostrar como estruturo
            um Design System (tokens, componentes e documentação), criei este, com apoio de IA,
            aplicando o mesmo método.
          </span>
        </div>

        <div className={proto.Proto__Controls}>
          <Select
            label="Seção"
            icon={<Layers size={16} aria-hidden="true" />}
            value={sectionId}
            options={SECTIONS.map((s) => ({ id: s.id, label: s.label }))}
            onChange={changeSection}
          />
          <Select
            label="Página"
            icon={<FileText size={16} aria-hidden="true" />}
            value={page.id}
            options={section.pages.map((p) => ({ id: p.id, label: p.label }))}
            onChange={setPageId}
            align="end"
          />
        </div>
      </figcaption>

      <div className={styles.Figma__Stage}>
        <iframe
          key={page.id}
          className={styles.Figma__Frame}
          src={embedUrl(page.id)}
          title={`Design System no Figma: ${page.label}`}
          loading="lazy"
          allowFullScreen
        />
      </div>
    </figure>
  )
}
