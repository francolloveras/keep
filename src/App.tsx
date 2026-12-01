import Card, { CardBody, CardHeader, CardSubtitle, CardTitle } from '@/ui/card'
import LinkButton from '@/ui/link-button'
import Chart from '@/components/chart'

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
          <CardTitle>¿Qué querés hacer?</CardTitle>
        </CardHeader>
        <CardBody className="grid grid-cols-4 gap-y-6 gap-x-3">
          <LinkButton href="#" icon="dollarSign">
            Mis gastos
          </LinkButton>
          <LinkButton href="#" icon="tv">
            Mis servicios
          </LinkButton>
          <LinkButton href="#" icon="creditCard">
            Mis tarjetas
          </LinkButton>
          <LinkButton href="#" icon="user">
            Mi perfil
          </LinkButton>
          <LinkButton href="#" icon="settings">
            Configuración
          </LinkButton>
        </CardBody>
      </Card>
    </div>
  )
}
