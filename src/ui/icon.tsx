import { cx } from '@/lib/utils'
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  DollarSign,
  Droplet,
  Home,
  LogOut,
  Mail,
  Phone,
  Plus,
  Settings,
  Tv,
  User,
  Wifi,
  Zap,
} from 'lucide-react'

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
  chevronLeft: ChevronLeft,
  chevronRight: ChevronRight,
  creditCard: CreditCard,
  dollarSign: DollarSign,
  droplet: Droplet,
  home: Home,
  logout: LogOut,
  mail: Mail,
  phone: Phone,
  plus: Plus,
  settings: Settings,
  tv: Tv,
  user: User,
  wifi: Wifi,
  zap: Zap,
}
