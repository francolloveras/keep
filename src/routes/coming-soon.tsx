import Card, { CardBody, CardHeader, CardSubtitle, CardTitle } from '@/ui/card'

export default function ComingSoon({ title }: { title: string }) {
  return (
    <Card>
      <CardHeader>
        <CardSubtitle>Próximamente</CardSubtitle>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardBody>
        <p className="text-sm text-neutral-600">Esta sección estará disponible próximamente.</p>
      </CardBody>
    </Card>
  )
}
