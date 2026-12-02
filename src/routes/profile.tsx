import Card, { CardBody, CardHeader, CardSubtitle, CardTitle } from '@/ui/card'
import user from '@/lib/data/user.json'
import { getInitials } from '@/lib/utils'
import Icon from '@/ui/icon'

export default function Profile() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-neutral-600">Cuenta</p>
        <h1 className="text-2xl font-medium">Mi perfil</h1>
      </div>
      <Card>
        <CardBody className="flex items-center gap-4">
          <div
            aria-hidden="true"
            className="grid size-14 shrink-0 place-content-center rounded-full bg-indigo-600 text-xl font-medium text-indigo-100"
          >
            {getInitials(user.name)}
          </div>
          <div>
            <p className="text-lg font-medium text-neutral-900">{user.name}</p>
            <p className="text-sm text-neutral-600">Información de tu cuenta</p>
          </div>
        </CardBody>
      </Card>
      <Card>
        <CardHeader icon="user">
          <CardSubtitle>Perfil</CardSubtitle>
          <CardTitle>Información personal</CardTitle>
        </CardHeader>
        <CardBody>
          <dl className="py-1.5">
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
              <dt className="inline-flex items-center gap-x-2 text-base text-neutral-600">
                <Icon icon="user" className="size-3.5" />
                Nombre
              </dt>
              <dd className="text-base font-medium text-neutral-900">{user.name}</dd>
            </div>
          </dl>
          <dl className="py-1.5">
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
              <dt className="inline-flex items-center gap-x-2 text-base text-neutral-600">
                <Icon icon="mail" className="size-3.5" />
                Email
              </dt>
              <dd className="text-base font-medium text-neutral-900">{user.email}</dd>
            </div>
          </dl>
          <dl className="py-1.5">
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
              <dt className="inline-flex items-center gap-x-2 text-base text-neutral-600">
                <Icon icon="phone" className="size-3.5" />
                Teléfono
              </dt>
              <dd className="text-base font-medium text-neutral-900">{user.phone}</dd>
            </div>
          </dl>
          <dl className="py-1.5">
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
              <dt className="inline-flex items-center gap-x-2 text-base text-neutral-600">
                <Icon icon="home" className="size-3.5" />
                Dirección
              </dt>
              <dd className="text-base font-medium text-neutral-900">{user.address}</dd>
            </div>
          </dl>
        </CardBody>
      </Card>
      <button className="inline-flex items-center justify-center gap-x-2 w-full bg-red-600 text-white shadow-xs py-2 px-4 rounded-xl hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2">
        <Icon icon="logout" className="size-3.5" strokeWidth={3} />
        Cerrar sesión
      </button>
    </div>
  )
}
