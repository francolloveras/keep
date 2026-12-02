import Card, { CardBody, CardHeader, CardSubtitle, CardTitle } from '@/ui/card'
import services from '@/lib/data/services.json'
import Icon from '@/ui/icon'
import Currency from '@/ui/currency'
import type { IconName } from '@/ui/icon'
import primeVideo from '@/assets/logos/prime-video.svg'
import netflix from '@/assets/logos/netflix.svg'
import spotify from '@/assets/logos/spotify.svg'

const serviceLogos: Record<string, string> = {
  netflix,
  spotify: spotify,
  'prime video': primeVideo,
}

function getServiceIcon(name: string): IconName {
  const normalizedName = name.toLowerCase()

  if (normalizedName.includes('internet')) return 'wifi'
  if (normalizedName.includes('electricidad')) return 'zap'
  if (normalizedName.includes('agua')) return 'droplet'

  return 'tv'
}

export default function Services() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-neutral-600">Cuenta</p>
          <h1 className="text-2xl font-medium">Mis servicios</h1>
        </div>
        <button
          type="button"
          disabled
          title="Disponible próximamente"
          className="inline-flex items-center justify-center gap-x-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Icon icon="plus" className="size-4" />
          Agregar servicio
        </button>
      </div>
      <Card>
        <CardHeader icon="tv">
          <CardSubtitle>Servicios registrados</CardSubtitle>
          <CardTitle>Mis suscripciones</CardTitle>
        </CardHeader>
        <CardBody className="space-y-3">
          {services.map((service) => {
            const logo = serviceLogos[service.name.toLowerCase()]

            return (
              <div key={service.id} className="flex items-center gap-4 rounded-xl border border-neutral-200 p-4">
                <div
                  className={`grid size-12 shrink-0 place-content-center rounded-lg ${
                    logo ? 'border border-neutral-200 bg-white p-1' : 'bg-indigo-100 text-indigo-600'
                  }`}
                >
                  {logo ? (
                    <img src={logo} alt="" className="h-7 w-10 object-contain" />
                  ) : (
                    <Icon icon={getServiceIcon(service.name)} className="size-5" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-medium text-neutral-900">{service.name}</p>
                  <p className="text-sm text-neutral-600">{service.category}</p>
                </div>
                <Currency
                  value={service.price}
                  currency={service.currency}
                  className="ml-auto shrink-0 text-right font-medium text-neutral-900"
                />
              </div>
            )
          })}
          {services.length === 0 && (
            <p className="text-sm text-neutral-600">Todavía no hay servicios registrados en tu cuenta.</p>
          )}
        </CardBody>
      </Card>
      <p className="text-center text-xs text-neutral-500">
        La opción para agregar servicios estará disponible próximamente.
      </p>
    </div>
  )
}
