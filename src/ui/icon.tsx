import { Bookmark, CreditCard, Home } from 'lucide-react'

export default function Icon({
  icon,
  strokeWidth,
  ref,
}: {
  icon: IconName
  strokeWidth?: number
  ref?: React.Ref<SVGSVGElement>
}) {
  const IconComponent = iconMap[icon]

  if (!IconComponent) {
    throw new Error(`Icon "${icon}" not found.`)
  }

  return <IconComponent ref={ref} strokeWidth={strokeWidth} />
}

export type IconName = keyof typeof iconMap

const iconMap = {
  bookmark: Bookmark,
  creditCard: CreditCard,
  home: Home,
}
