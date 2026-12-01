import Card, { CardBody, CardHeader, CardSubtitle, CardTitle } from '@/ui/card'
import user from '@/lib/user.json'
import { getInitials } from '@/lib/utils'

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
              <dt className="text-base text-neutral-600">Nombre</dt>
              <dd className="text-base font-medium text-neutral-900">{user.name}</dd>
            </div>
          </dl>
          <dl className="py-1.5">
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
              <dt className="text-base text-neutral-600">Email</dt>
              <dd className="text-base font-medium text-neutral-900">{user.email}</dd>
            </div>
          </dl>
          <dl className="py-1.5">
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
              <dt className="text-base text-neutral-600">Teléfono</dt>
              <dd className="text-base font-medium text-neutral-900">{user.phone}</dd>
            </div>
          </dl>
          <dl className="py-1.5">
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
              <dt className="text-base text-neutral-600">Dirección</dt>
              <dd className="text-base font-medium text-neutral-900">{user.address}</dd>
            </div>
          </dl>
        </CardBody>
      </Card>
    </div>
  )
}
