/**
 * Shared primitive types used across the domain model.
 * These types are intended to be shared verbatim with the future backend.
 */

/** ISO-8601 timestamp or date string, e.g. "2026-12-01" or "2026-12-01T08:30:00Z". */
export type ISODateString = string

/** Stable identifier. Backends may use UUIDs or slugs; the frontend treats it as opaque. */
export type EntityId = string

export type LocaleCode = 'en' | 'he'

/**
 * Text that may be published in more than one language.
 * English is required as the canonical fallback; Hebrew is optional because
 * many sources publish trim/equipment names only in one language.
 */
export interface LocalizedText {
  en: string
  he?: string
}

export type CurrencyCode = 'ILS'

/** Monetary amount in whole currency units (shekels, not agorot). */
export interface Money {
  amount: number
  currency: CurrencyCode
}

/** Inclusive numeric range, used for summaries such as "power 120–180 HP". */
export interface NumericRange {
  min: number
  max: number
}
