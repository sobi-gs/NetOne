export type Locale = 'fa' | 'en'

export const locales = ['fa', 'en'] as const

export function isLocale(value: string): value is Locale {
  return value === 'fa' || value === 'en'
}
