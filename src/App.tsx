import Card, { CardBody, CardHeader, CardSubtitle, CardTitle } from '@/ui/card'
import LinkButton from '@/ui/link-button'
import Chart from '@/components/chart'
import { PATHS } from '@/lib/const'

export default function App() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-neutral-600">Bienvenido,</p>
        <h3 className="font-medium text-2xl">Franco Lloveras</h3>
      </div>
      <Card>
        <CardHeader icon="creditCard">
          <CardSubtitle>Resumen</CardSubtitle>
          <CardTitle>Total gastado</CardTitle>
        </CardHeader>
        <CardBody className="space-y-6">
          <Chart />
        </CardBody>
      </Card>
      <Card>
        <CardHeader icon="bookmark">
          <CardSubtitle>Accesos rápidos</CardSubtitle>
          <CardTitle>Gestiona tu cuenta</CardTitle>
        </CardHeader>
        <CardBody className="grid grid-cols-4 gap-y-6 gap-x-3">
          <LinkButton href={PATHS.expenses} icon="dollarSign">
            Mis gastos
          </LinkButton>
          <LinkButton href={PATHS.services} icon="tv">
            Mis servicios
          </LinkButton>
          <LinkButton href={PATHS.cards} icon="creditCard">
            Mis tarjetas
          </LinkButton>
          <LinkButton href={PATHS.profile} icon="user">
            Mi perfil
          </LinkButton>
          <LinkButton href={PATHS.settings} icon="settings">
            Configuración
          </LinkButton>
        </CardBody>
      </Card>
    </div>
  )
}
