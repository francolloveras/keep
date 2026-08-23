import Card, { CardBody, CardHeader, CardSubtitle, CardTitle } from '@/ui/card'
import LinkButton from '@/ui/link-button'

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
        <CardBody>Gráfico con el resumen total</CardBody>
      </Card>
      <Card>
        <CardHeader icon="bookmark">
          <CardSubtitle>Accesos rápidos</CardSubtitle>
          <CardTitle>¿Qué querés hacer?</CardTitle>
        </CardHeader>
        <CardBody className="grid grid-cols-4">
          <LinkButton href="#" icon="dollarSign">
            Mis gastos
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
