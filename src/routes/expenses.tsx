import { useState } from 'react'
import Card, { CardBody, CardHeader, CardSubtitle, CardTitle } from '@/ui/card'
import Currency from '@/ui/currency'
import Icon from '@/ui/icon'
import expenses from '@/lib/expenses'
import mastercard from '@/assets/logos/mastercard.svg'
import visa from '@/assets/logos/visa.svg'
import { cx } from '@/lib/utils'

const paymentLogos: Record<string, string> = {
  visa,
  mastercard,
}

const paymentMethods = [...new Set(expenses.map((expense) => expense.card))]

const dateFormatter = new Intl.DateTimeFormat('es-AR', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

function getInstallmentProgress(dueDate: string, dueDay: number, installments: number, today: Date) {
  const [year, month] = dueDate.split('-').map(Number)
  let paid = 0

  for (let installment = 0; installment < installments; installment += 1) {
    const installmentMonth = new Date(year, month - 1 + installment, 1)
    const lastDayOfMonth = new Date(installmentMonth.getFullYear(), installmentMonth.getMonth() + 1, 0).getDate()
    const date = new Date(installmentMonth.getFullYear(), installmentMonth.getMonth(), Math.min(dueDay, lastDayOfMonth))

    if (date > today) break
    paid += 1
  }

  return {
    paid,
    remaining: installments - paid,
  }
}

function formatDueDate(date: string) {
  return dateFormatter.format(new Date(`${date}T00:00:00`))
}

export default function Expenses() {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string | null>(null)
  const [selectedPaymentStatus, setSelectedPaymentStatus] = useState<'all' | 'paid' | 'pending'>('all')
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const sortedExpenses = [...expenses]
    .map((expense) => ({
      ...expense,
      progress: getInstallmentProgress(expense.dueDate, expense.dueDay, expense.installments, today),
    }))
    .sort((first, second) => second.dueDate.localeCompare(first.dueDate))

  const methodFilteredExpenses = sortedExpenses.filter(
    (expense) => selectedPaymentMethod === null || expense.card === selectedPaymentMethod,
  )

  const filteredExpenses = methodFilteredExpenses.filter((expense) => {
    if (selectedPaymentStatus === 'paid') return expense.progress.remaining === 0
    if (selectedPaymentStatus === 'pending') return expense.progress.remaining > 0
    return true
  })

  const paymentStatusFilters = [
    { label: 'Todos', value: 'all', count: methodFilteredExpenses.length },
    {
      label: 'Pagadas',
      value: 'paid',
      count: methodFilteredExpenses.filter((expense) => expense.progress.remaining === 0).length,
    },
    {
      label: 'Pendientes',
      value: 'pending',
      count: methodFilteredExpenses.filter((expense) => expense.progress.remaining > 0).length,
    },
  ] as const

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-neutral-600">Cuenta</p>
          <h1 className="text-2xl font-medium">Mis gastos</h1>
        </div>
        <button
          type="button"
          disabled
          title="Disponible próximamente"
          className="inline-flex items-center justify-center gap-x-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Icon icon="plus" className="size-4" />
          Agregar gasto
        </button>
      </div>
      <Card>
        <CardHeader icon="dollarSign">
          <CardSubtitle>Movimientos registrados</CardSubtitle>
          <CardTitle>Gastos y compras</CardTitle>
        </CardHeader>
        <CardBody className="space-y-3">
          <p className="text-xs font-medium text-neutral-600">Método de pago</p>
          <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filtrar por medio de pago">
            <button
              type="button"
              aria-pressed={selectedPaymentMethod === null}
              onClick={() => setSelectedPaymentMethod(null)}
              className={cx(
                'shrink-0 rounded-full px-3 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600',
                selectedPaymentMethod === null
                  ? 'bg-indigo-600 font-medium text-white'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200',
              )}
            >
              Todos ({expenses.length})
            </button>
            {paymentMethods.map((method) => {
              const isSelected = selectedPaymentMethod === method
              const count = expenses.filter((expense) => expense.card === method).length
              const label = method === 'Prestamo' ? 'Préstamo' : method

              return (
                <button
                  key={method}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedPaymentMethod(method)}
                  className={cx(
                    'shrink-0 rounded-full px-3 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600',
                    isSelected
                      ? 'bg-indigo-600 font-medium text-white'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200',
                  )}
                >
                  {label} ({count})
                </button>
              )
            })}
          </div>
          <div className="space-y-2">
            <p className="text-xs font-medium text-neutral-600">Estado de pago</p>
            <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filtrar por estado de pago">
              {paymentStatusFilters.map((filter) => {
                const isSelected = selectedPaymentStatus === filter.value

                return (
                  <button
                    key={filter.value}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedPaymentStatus(filter.value)}
                    className={cx(
                      'shrink-0 rounded-full px-3 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600',
                      isSelected
                        ? 'bg-indigo-600 font-medium text-white'
                        : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200',
                    )}
                  >
                    {filter.label} ({filter.count})
                  </button>
                )
              })}
            </div>
          </div>
          {filteredExpenses.map((expense) => {
            const paymentMethod = expense.card === 'Prestamo' ? 'Préstamo' : expense.card
            const logo = paymentLogos[expense.card.toLowerCase()]

            return (
              <div
                key={expense.id}
                className={cx(
                  'flex items-center gap-4 rounded-xl border p-4',
                  expense.progress.remaining === 0 ? 'border-emerald-200 bg-emerald-50/50' : 'border-neutral-200',
                )}
              >
                <div
                  className={cx('grid size-12 shrink-0 place-content-center rounded-lg p-1', {
                    'border border-neutral-200 bg-white': logo,
                    'bg-[#1a1f71]': paymentMethod.toLowerCase() === 'visa',
                    'bg-indigo-100 text-indigo-600': !logo,
                  })}
                >
                  {logo ? (
                    <img src={logo} alt="" className="h-7 w-10 object-contain" />
                  ) : (
                    <Icon icon={expense.card === 'Prestamo' ? 'dollarSign' : 'creditCard'} className="size-5" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate font-medium text-neutral-900">{expense.concept}</p>
                    {expense.progress.remaining === 0 && (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800">
                        Pagado
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-neutral-600">
                    {paymentMethod} · {expense.installments} cuotas
                  </p>
                  <p className="text-xs text-neutral-500">Vencimiento: {formatDueDate(expense.dueDate)}</p>
                  <div className="mt-3 space-y-2">
                    <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 text-xs text-neutral-600">
                      <span>
                        {expense.progress.paid} de {expense.installments}{' '}
                        {expense.progress.paid === 1 ? 'cuota pagada' : 'cuotas pagadas'}
                      </span>
                      <span>&bull;</span>
                      <span>
                        {expense.progress.remaining === 0
                          ? 'Sin cuotas pendientes'
                          : `${expense.progress.remaining} ${
                              expense.progress.remaining === 1 ? 'cuota pendiente' : 'cuotas pendientes'
                            }`}
                      </span>
                    </div>
                    <div
                      role="progressbar"
                      aria-label={`Cuotas pagadas de ${expense.concept}`}
                      aria-valuemin={0}
                      aria-valuemax={expense.installments}
                      aria-valuenow={expense.progress.paid}
                      className="h-1.5 overflow-hidden rounded-full bg-neutral-200"
                    >
                      <div
                        className={cx(
                          'h-full rounded-full transition-[width]',
                          expense.progress.remaining === 0 ? 'bg-emerald-600' : 'bg-indigo-600',
                        )}
                        style={{
                          width: `${(expense.progress.paid / expense.installments) * 100}%`,
                        }}
                      />
                    </div>
                    <div className="flex items-center gap-1 text-xs text-neutral-500">
                      <span>Cuota:</span>
                      <Currency value={expense.amount / expense.installments} className="font-normal" />
                    </div>
                  </div>
                </div>
                <Currency value={expense.amount} className="ml-auto shrink-0 text-right font-medium text-neutral-900" />
              </div>
            )
          })}
          {filteredExpenses.length === 0 && (
            <p className="text-sm text-neutral-600">
              {sortedExpenses.length === 0
                ? 'Todavía no hay gastos registrados en tu cuenta.'
                : 'No hay gastos que coincidan con los filtros seleccionados.'}
            </p>
          )}
        </CardBody>
      </Card>
      <p className="text-center text-xs text-neutral-500">
        Las cuotas pagadas son una estimación basada en sus fechas de vencimiento. La opción para agregar gastos estará
        disponible próximamente.
      </p>
    </div>
  )
}
