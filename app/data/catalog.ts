import type { Messages } from './messages'
import type { Locale } from './locale'

export const serviceOrder = ['website', 'app', 'setup', 'online'] as const
export type ServiceId = (typeof serviceOrder)[number]

export const portfolioOrder = ['restaurant', 'barbershop', 'repair'] as const
export type PortfolioId = (typeof portfolioOrder)[number]

export const priceAmounts: Record<ServiceId, number> = {
  website: 18_000_000,
  app: 48_000_000,
  setup: 7_500_000,
  online: 22_000_000,
}

export const portfolioAmounts: Record<PortfolioId, readonly number[]> = {
  restaurant: [340_000, 95_000, 35_000],
  barbershop: [180_000, 90_000, 120_000],
  repair: [150_000, 250_000, 80_000],
}

export const portfolioTones: Record<PortfolioId, 'warm' | 'cool' | 'steel'> = {
  restaurant: 'warm',
  barbershop: 'cool',
  repair: 'steel',
}

export function serviceContent(copy: Messages, id: ServiceId) {
  return copy.services.items[id]
}

export function portfolioContent(copy: Messages, id: PortfolioId) {
  const item = copy.portfolio.items[id]
  const amounts = portfolioAmounts[id]
  return {
    ...item,
    tone: portfolioTones[id],
    rows: item.rows.map((row, index) => ({
      name: row.name,
      detail: row.detail,
      amount: amounts[index] ?? 0,
    })),
  }
}

export function pricingContent(copy: Messages, id: ServiceId, locale: Locale) {
  return {
    id,
    locale,
    ...copy.pricing.plans[id],
    amount: priceAmounts[id],
  }
}
