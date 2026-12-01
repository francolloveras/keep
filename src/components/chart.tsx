import { useState } from 'react'
import Currency from '@/ui/currency'
import Icon from '@/ui/icon'
import data from '@/lib/data.json'

const installmentTotals = new Map<string, number>()

for (const bill of data) {
  const firstDueDate = new Date(`${bill.dueDate}T00:00:00`)
  const monthlyAmount = bill.amount / bill.installments

  for (let installment = 0; installment < bill.installments; installment += 1) {
    const dueMonth = new Date(firstDueDate.getFullYear(), firstDueDate.getMonth() + installment, 1)
    const key = `${dueMonth.getFullYear()}-${dueMonth.getMonth()}`
    installmentTotals.set(key, (installmentTotals.get(key) ?? 0) + monthlyAmount)
  }
}

const monthFormatter = new Intl.DateTimeFormat('es-AR', { month: 'long' })
const shortMonthFormatter = new Intl.DateTimeFormat('es-AR', { month: 'short' })
const numberFormatter = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 1 })

function getMonthKey(date: Date) {
  return `${date.getFullYear()}-${date.getMonth()}`
}

function hasData(date: Date) {
  return (installmentTotals.get(getMonthKey(date)) ?? 0) > 0
}

function formatMonth(date: Date) {
  return monthFormatter.format(date)
}

function formatShortMonth(date: Date) {
  const month = shortMonthFormatter.format(date).replace('.', '')
  return month === 'sep' ? 'sept' : month
}

function formatAxisValue(value: number) {
  return value === 0 ? '$ 0' : `$ ${numberFormatter.format(value / 1000)} mil`
}

export default function Chart() {
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const now = new Date()
    return new Date(now.getFullYear(), now.getMonth(), 1)
  })

  const months = Array.from(
    { length: 7 },
    (_, index) => new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + index - 3, 1),
  )
  const values = months.map((month) => installmentTotals.get(getMonthKey(month)) ?? 0)
  const maxValue = Math.max(...values)
  const selectedValue = installmentTotals.get(getMonthKey(selectedMonth)) ?? 0
  const previousMonth = new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() - 1, 1)
  const nextMonth = new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + 1, 1)

  function changeMonth(offset: number) {
    setSelectedMonth((month) => {
      const newMonth = new Date(month.getFullYear(), month.getMonth() + offset, 1)
      return hasData(newMonth) ? newMonth : month
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <p>Total de {formatMonth(selectedMonth)}</p>
        <Currency value={selectedValue} className="text-lg font-medium" />
        <Currency value={0} currency="USD" className="text-lg font-medium" />
      </div>
      <div className="pt-4">
        <div className="flex h-52">
          <div className="relative w-20 shrink-0 text-right text-xs text-neutral-500 sm:text-sm">
            <span className="absolute right-2 top-0 -translate-y-1/2 whitespace-nowrap">
              {formatAxisValue(maxValue)}
            </span>
            <span className="absolute right-2 top-1/2 -translate-y-1/2 whitespace-nowrap">
              {formatAxisValue(maxValue / 2)}
            </span>
            <span className="absolute bottom-0 right-2 translate-y-1/2 whitespace-nowrap">$ 0</span>
          </div>
          <div className="relative flex min-w-0 flex-1 items-end justify-around border-b border-neutral-300">
            <div className="absolute inset-x-0 top-0 border-t border-dashed border-neutral-300" />
            <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-neutral-300" />
            {months.map((month, index) => (
              <div key={getMonthKey(month)} className="relative z-10 flex h-full flex-1 items-end justify-center">
                <div
                  className={`w-8 max-w-[70%] rounded-t-xl sm:w-10 ${
                    getMonthKey(month) === getMonthKey(selectedMonth) ? 'bg-indigo-800' : 'bg-indigo-600'
                  }`}
                  style={{
                    height: maxValue === 0 ? 0 : `${(values[index] / maxValue) * 100}%`,
                  }}
                  title={`${formatMonth(month)}: ${new Intl.NumberFormat('es-AR', {
                    style: 'currency',
                    currency: 'ARS',
                  }).format(values[index])}`}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="ml-20 flex">
          {months.map((month) => (
            <span
              key={getMonthKey(month)}
              className={`flex-1 pt-2 text-center text-xs sm:text-sm ${
                getMonthKey(month) === getMonthKey(selectedMonth)
                  ? 'font-semibold text-neutral-900'
                  : 'text-neutral-500'
              }`}
            >
              {formatShortMonth(month)}
            </span>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between">
        <button
          type="button"
          aria-label="Mes anterior"
          disabled={!hasData(previousMonth)}
          onClick={() => changeMonth(-1)}
          className="cursor-pointer grid size-10 place-content-center rounded-xl bg-indigo-50 text-indigo-600 transition-colors enabled:hover:bg-indigo-100 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Icon icon="chevronLeft" className="size-5" />
        </button>
        <p className="text-sm font-medium capitalize text-neutral-700">
          {formatMonth(selectedMonth)} {selectedMonth.getFullYear()}
        </p>
        <button
          type="button"
          aria-label="Mes siguiente"
          disabled={!hasData(nextMonth)}
          onClick={() => changeMonth(1)}
          className="cursor-pointer grid size-10 place-content-center rounded-xl bg-indigo-50 text-indigo-600 transition-colors enabled:hover:bg-indigo-100 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Icon icon="chevronRight" className="size-5" />
        </button>
      </div>
    </div>
  )
}
