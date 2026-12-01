import clsx, { type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cx(...args: ClassValue[]) {
  return twMerge(clsx(...args))
}

export function getInitials(name: string) {
  const names = name.split(' ')
  const initials = names.map((n) => n[0].toUpperCase()).join('')

  return initials
}
