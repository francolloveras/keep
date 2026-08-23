import Icon from '@/ui/icon'

export default function Breadcrumb() {
  return (
    <nav>
      <ol>
        <li className="inline-flex items-center gap-x-1.5 text-sm text-neutral-800">
          <Icon icon="home" className="size-3.5" />
          Inicio
        </li>
      </ol>
    </nav>
  )
}
