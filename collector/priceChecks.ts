import type { ValidationIssue } from '../src/types'

/** Plausible range for a new passenger car list price in Israel, in ILS. */
export const PRICE_RANGE = { min: 40_000, max: 3_000_000 }
/** A price moving more than this between runs is held for manual review. */
export const MAX_PRICE_CHANGE_RATIO = 0.35

interface PriceCheckInput {
  label: string
  price: number
  previousPrice: number | undefined
  licensingFee: number | null
  publishedTotal: number | null
  modelId: string
  versionId?: string
}

/** Shared checks for any published price: plausibility, jump vs previous run, and total consistency. */
export function checkPrice({ label, price, previousPrice, licensingFee, publishedTotal, modelId, versionId }: PriceCheckInput): ValidationIssue[] {
  const issues: ValidationIssue[] = []
  const at = { modelId, versionId: versionId ?? null, field: 'price' }
  if (price < PRICE_RANGE.min || price > PRICE_RANGE.max) {
    issues.push({ code: 'suspicious_price', severity: 'critical', message: `Price ₪${price} for ${label} is outside the plausible range.`, ...at })
  }
  if (previousPrice && Math.abs(price - previousPrice) / previousPrice > MAX_PRICE_CHANGE_RATIO) {
    issues.push({ code: 'suspicious_price', severity: 'critical', message: `Price for ${label} changed from ₪${previousPrice} to ₪${price}; held for manual review.`, ...at })
  }
  if (publishedTotal !== null && licensingFee !== null && publishedTotal !== price + licensingFee) {
    issues.push({
      code: 'suspicious_price',
      severity: 'critical',
      message: `Published total ₪${publishedTotal} for ${label} ≠ price ₪${price} + fee ₪${licensingFee}; parsing may be wrong.`,
      ...at,
    })
  }
  return issues
}
