import type { Locale } from '~/data/locale'

function intlLocale(locale: Locale) {
  return locale === 'fa' ? 'fa-IR' : 'en-US'
}

export function formatNumber(value: number, locale: Locale) {
  return new Intl.NumberFormat(intlLocale(locale), {
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatToman(amount: number, locale: Locale) {
  const formatted = formatNumber(amount, locale)
  return locale === 'fa' ? `${formatted} تومان` : `${formatted} toman`
}
