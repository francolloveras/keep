import { Link } from 'react-router-dom'
import Card, { CardBody, CardHeader, CardSubtitle, CardTitle } from '@/ui/card'
import Icon from '@/ui/icon'
import { PATHS } from '@/lib/const'

const accountLinks = [
  { label: 'Mi perfil', description: 'Información personal', to: PATHS.profile, icon: 'user' as const },
  { label: 'Mis tarjetas', description: 'Medios de pago registrados', to: PATHS.cards, icon: 'creditCard' as const },
  { label: 'Mis servicios', description: 'Suscripciones y servicios', to: PATHS.services, icon: 'tv' as const },
]

export default function Settings() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-neutral-600">Cuenta</p>
        <h1 className="text-2xl font-medium">Configuración</h1>
      </div>
      <Card>
        <CardHeader icon="settings">
          <CardSubtitle>Preferencias</CardSubtitle>
          <CardTitle>Configuración regional</CardTitle>
        </CardHeader>
        <CardBody className="divide-y divide-neutral-200">
          <div className="flex flex-col gap-1 py-3 first:pt-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <div>
              <p className="font-medium text-neutral-900">Idioma</p>
              <p className="text-sm text-neutral-600">Idioma y formatos regionales de la aplicación</p>
            </div>
            <p className="text-sm text-neutral-700">Español (Argentina)</p>
          </div>
          <div className="flex flex-col gap-1 py-3 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <div>
              <p className="font-medium text-neutral-900">Moneda</p>
              <p className="text-sm text-neutral-600">Moneda usada para mostrar tus gastos</p>
            </div>
            <p className="text-sm text-neutral-700">Peso argentino (ARS)</p>
          </div>
        </CardBody>
      </Card>
      <Card>
        <CardHeader icon="user">
          <CardSubtitle>Cuenta</CardSubtitle>
          <CardTitle>Gestiona tu información</CardTitle>
        </CardHeader>
        <CardBody className="space-y-3">
          {accountLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex items-center gap-4 rounded-xl border border-neutral-200 p-4 transition-colors hover:border-indigo-300 hover:bg-indigo-50/50"
            >
              <div className="grid size-10 shrink-0 place-content-center rounded-lg bg-indigo-100 text-indigo-600">
                <Icon icon={item.icon} className="size-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-neutral-900">{item.label}</p>
                <p className="text-sm text-neutral-600">{item.description}</p>
              </div>
              <Icon icon="chevronRight" className="size-4 shrink-0 text-neutral-400" />
            </Link>
          ))}
        </CardBody>
      </Card>
      <p className="text-center text-xs text-neutral-500">La edición de preferencias estará disponible próximamente.</p>
    </div>
  )
}
