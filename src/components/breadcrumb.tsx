import Icon from '@/ui/icon'
import { PATHS } from '@/lib/const'
import { Link, useLocation } from 'react-router-dom'

const routeNames: Record<string, string> = {
  [PATHS.expenses]: 'Gastos',
  [PATHS.services]: 'Servicios',
  [PATHS.cards]: 'Tarjetas',
  [PATHS.profile]: 'Perfil',
  [PATHS.settings]: 'Configuración',
}

export default function Breadcrumb() {
  const { pathname } = useLocation()
  const currentPage = routeNames[pathname] ?? (pathname === PATHS.home ? undefined : 'No encontrado')

  return (
    <nav>
      <ol className="flex items-center gap-x-1.5 text-sm text-neutral-800">
        <li>
          {currentPage ? (
            <Link to={PATHS.home} className="inline-flex items-center gap-x-1.5 hover:text-indigo-700">
              <Icon icon="home" className="size-3.5" />
              Inicio
            </Link>
          ) : (
            <span className="inline-flex items-center gap-x-1.5">
              <Icon icon="home" className="size-3.5" />
              Inicio
            </span>
          )}
        </li>
        {currentPage && (
          <>
            <li aria-hidden="true">
              <Icon icon="chevronRight" className="size-3.5 text-neutral-400" />
            </li>
            <li aria-current="page" className="text-neutral-600">
              {currentPage}
            </li>
          </>
        )}
      </ol>
    </nav>
  )
}
