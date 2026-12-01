import Card, { CardBody, CardHeader, CardSubtitle, CardTitle } from '@/ui/card'
import { PATHS } from '@/lib/const'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <Card>
      <CardHeader>
        <CardSubtitle>Error 404</CardSubtitle>
        <CardTitle>Página no encontrada</CardTitle>
      </CardHeader>
      <CardBody>
        <Link to={PATHS.home} className="text-sm text-indigo-700 hover:underline">
          Volver al inicio
        </Link>
      </CardBody>
    </Card>
  )
}
