import Icon, { type IconName } from '@/ui/icon'

export default function LinkButton({
  href,
  icon,
  children,
}: {
  href: string
  icon: IconName
  children: React.ReactNode
}) {
  return (
    <a href={href} className="group flex flex-col items-center gap-y-3">
      <div className="rounded-full bg-violet-200 border border-violet-400 text-violet-700 grid place-content-center size-12 transition-transform group-hover:-translate-y-1">
        <Icon icon={icon} />
      </div>
      <p className="text-neutral-900 transition-colors group-hover:text-violet-800 text-xs">{children}</p>
    </a>
  )
}
