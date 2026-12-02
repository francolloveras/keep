import Card, { CardBody, CardHeader, CardSubtitle, CardTitle } from '@/ui/card'
import Icon from '@/ui/icon'
import cards from '@/lib/cards.json'
import mastercardLogo from '@/assets/mastercard-logo.svg'
import visaLogo from '@/assets/visa-logo.svg'

const cardLogos: Record<string, string> = {
  visa: visaLogo,
  mastercard: mastercardLogo,
}

export default function Cards() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-neutral-600">Cuenta</p>
          <h1 className="text-2xl font-medium">Mis tarjetas</h1>
        </div>
        <button
          type="button"
          disabled
          title="Disponible próximamente"
          className="inline-flex items-center justify-center gap-x-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Icon icon="plus" className="size-4" />
          Agregar tarjeta
        </button>
      </div>
      <Card>
        <CardHeader icon="creditCard">
          <CardSubtitle>Tarjetas registradas</CardSubtitle>
          <CardTitle>Medios de pago</CardTitle>
        </CardHeader>
        <CardBody className="space-y-3">
          {cards.map((card) => (
            <div key={card.id} className="flex items-center gap-4 rounded-xl border border-neutral-200 p-4">
              <div
                className={`grid size-12 shrink-0 place-content-center rounded-lg p-1 ${
                  card.brand.toLowerCase() === 'visa' ? 'bg-[#1a1f71]' : 'border border-neutral-200 bg-white'
                }`}
              >
                {cardLogos[card.brand.toLowerCase()] ? (
                  <img src={cardLogos[card.brand.toLowerCase()]} alt="" className="h-7 w-10 object-contain" />
                ) : (
                  <Icon icon="creditCard" className="size-5 text-indigo-600" />
                )}
              </div>
              <div>
                <p className="font-medium text-neutral-900">
                  {card.brand} •••• {card.lastDigits}
                </p>
                <p className="text-sm text-neutral-600">Fecha de vencimiento: {card.expiry}</p>
              </div>
            </div>
          ))}
          {cards.length === 0 && (
            <p className="text-sm text-neutral-600">Todavía no hay tarjetas registradas en tu cuenta.</p>
          )}
        </CardBody>
      </Card>
      <p className="text-center text-xs text-neutral-500">
        La opción para agregar tarjetas estará disponible próximamente.
      </p>
    </div>
  )
}
