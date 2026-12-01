import { cx } from '@/lib/utils'
import type { IconName } from '@/ui/icon'
import Icon from '@/ui/icon'

export default function Card({ children }: { children: React.ReactNode }) {
  return <div className="rounded-xl shadow-xs bg-white border-neutral-200 border">{children}</div>
}

export function CardHeader({ icon, children }: { icon?: IconName; children: React.ReactNode }) {
  return (
    <div className="border-b border-neutral-200 p-6 flex justify-between items-center">
      <div>{children}</div>
      {icon && (
        <div>
          <Icon icon={icon} className="size-5 text-indigo-500" />
        </div>
      )}
    </div>
  )
}

export function CardTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="text-base">{children}</h3>
}

export function CardSubtitle({ children }: { children: React.ReactNode }) {
  return <p className="mb-1 text-xs uppercase tracking-widest text-gray-700">{children}</p>
}

export function CardBody({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cx('p-6', [className])}>{children}</div>
}
