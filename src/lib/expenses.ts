import templates from '@/lib/data/expenses.json'

const currentMonth = new Date()

function getDueDate(monthOffset: number, dueDay: number) {
  const month = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + monthOffset, 1)
  const lastDayOfMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const day = Math.min(dueDay, lastDayOfMonth)

  return `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

const expenses = templates.map(({ monthOffset, ...expense }) => ({
  ...expense,
  dueDate: getDueDate(monthOffset, expense.dueDay),
}))

export default expenses
