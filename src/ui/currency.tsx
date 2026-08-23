import { cx } from '@/lib/utils'

export default function Currency({
  value,
  currency = 'ARS',
  className,
}: {
  value: number
  currency?: string
  className?: string
}) {
  const parts = new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency,
  }).formatToParts(value)

  return (
    <p className={cx(className)}>
      {parts.map((part, index) =>
        part.type === 'fraction' ? (
          <sup key={index} className="text-[10px] ml-px">
            {part.value}
          </sup>
        ) : part.type !== 'decimal' ? (
          part.value
        ) : null,
      )}
    </p>
  )
}
