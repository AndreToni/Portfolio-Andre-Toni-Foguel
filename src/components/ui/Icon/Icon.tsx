import { type FC, type SVGProps } from 'react'
import { ICON_BODIES, type IconName } from './icons'

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'dangerouslySetInnerHTML'> {
  size?: number | string
  /** Espessura do traço; o padrão do estilo Sharp é 1.5 */
  strokeWidth?: number
}

export type IconComponent = FC<IconProps>

/* Monta o <svg> de um ícone; a cor segue o texto (currentColor) */
const renderIcon = (name: IconName, { size = 24, strokeWidth, ...rest }: IconProps) => {
  const body = strokeWidth
    ? ICON_BODIES[name].replace(/stroke-width="[\d.]+"/g, `stroke-width="${strokeWidth}"`)
    : ICON_BODIES[name]

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      {...rest}
      dangerouslySetInnerHTML={{ __html: body }}
    />
  )
}

const make = (name: IconName): IconComponent => {
  const Icon: IconComponent = (props) => renderIcon(name, props)
  Icon.displayName = `${name}Icon`
  return Icon
}

/*
 * Mesmos nomes que o site já usava, para a troca ser só de importação. Para um ícone novo: adicione o desenho em icons.ts e exporte aqui.
 */
export const ArrowRight = make('ArrowRight')
export const ArrowLeft = make('ArrowLeft')
export const X = make('X')
export const ChevronDown = make('ChevronDown')
export const Menu = make('Menu')
export const Plus = make('Plus')
export const Minus = make('Minus')
export const Check = make('Check')
export const CircleCheck = make('CircleCheck')
export const CheckCircle2 = make('CheckCircle2')
export const ExternalLink = make('ExternalLink')
export const Maximize2 = make('Maximize2')
export const ZoomIn = make('ZoomIn')
export const ZoomOut = make('ZoomOut')
export const RotateCcw = make('RotateCcw')
export const Info = make('Info')
export const Eye = make('Eye')
export const Search = make('Search')
export const Link2 = make('Link2')
export const LogIn = make('LogIn')
export const MousePointerClick = make('MousePointerClick')
export const TriangleAlert = make('TriangleAlert')
export const Hand = make('Hand')
export const Monitor = make('Monitor')
export const Smartphone = make('Smartphone')
export const Tablet = make('Tablet')
export const Sun = make('Sun')
export const Moon = make('Moon')
export const Volume2 = make('Volume2')
export const Unplug = make('Unplug')
export const Layers = make('Layers')
export const Sparkles = make('Sparkles')
export const Bot = make('Bot')
export const PenTool = make('PenTool')
export const Figma = make('Figma')
export const Palette = make('Palette')
export const Code2 = make('Code2')
export const Compass = make('Compass')
export const Target = make('Target')
export const Lightbulb = make('Lightbulb')
export const Rocket = make('Rocket')
export const LayoutTemplate = make('LayoutTemplate')
export const LayoutDashboard = make('LayoutDashboard')
export const LayoutGrid = make('LayoutGrid')
export const Combine = make('Combine')
export const Workflow = make('Workflow')
export const Network = make('Network')
export const ListChecks = make('ListChecks')
export const Microscope = make('Microscope')
export const Cog = make('Cog')
export const FileText = make('FileText')
export const FileSearch = make('FileSearch')
export const FileClock = make('FileClock')
export const MessagesSquare = make('MessagesSquare')
export const CalendarClock = make('CalendarClock')
export const CalendarRange = make('CalendarRange')
export const Timer = make('Timer')
export const Database = make('Database')
export const CloudUpload = make('CloudUpload')
export const Calculator = make('Calculator')
export const UserRound = make('UserRound')
export const Users = make('Users')
export const UsersRound = make('UsersRound')
export const UserX = make('UserX')
export const UserRoundX = make('UserRoundX')
export const Handshake = make('Handshake')
export const HardHat = make('HardHat')
export const ShieldCheck = make('ShieldCheck')
export const KeyRound = make('KeyRound')
export const Landmark = make('Landmark')
export const Factory = make('Factory')
export const Warehouse = make('Warehouse')
export const Store = make('Store')
export const House = make('House')
export const MapPin = make('MapPin')
export const Truck = make('Truck')
export const Wallet = make('Wallet')
export const Gift = make('Gift')
export const HeartPulse = make('HeartPulse')
