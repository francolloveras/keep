import { cx } from '@/lib/utils'
import { Bookmark, CreditCard, DollarSign, Home, Settings, User } from 'lucide-react'

export default function Icon({
  icon,
  className,
  strokeWidth,
  ref,
}: {
  icon: IconName
  className?: string
  strokeWidth?: number
  ref?: React.Ref<SVGSVGElement>
}) {
  const IconComponent = iconMap[icon]

  if (!IconComponent) {
    throw new Error(`Icon "${icon}" not found.`)
  }

  return <IconComponent ref={ref} strokeWidth={strokeWidth} className={cx(className)} />
}

export type IconName = keyof typeof iconMap

const iconMap = {
  bookmark: Bookmark,
  creditCard: CreditCard,
  dollarSign: DollarSign,
  home: Home,
  settings: Settings,
  user: User,
}
