import type { ISODateString, LocaleCode, Money, NumericRange } from '../types'

/** BCP-47 tags. English uses Israeli conventions (dd/mm/yyyy) to match the market. */
export const INTL_LOCALE: Record<LocaleCode, string> = { en: 'en-IL', he: 'he-IL' }

const cache = new Map<string, Intl.NumberFormat | Intl.DateTimeFormat>()

function numberFormat(locale: LocaleCode, options: Intl.NumberFormatOptions): Intl.NumberFormat {
  const key = `n|${locale}|${JSON.stringify(options)}`
  if (!cache.has(key)) cache.set(key, new Intl.NumberFormat(INTL_LOCALE[locale], options))
  return cache.get(key) as Intl.NumberFormat
}

function dateFormat(locale: LocaleCode, options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  const key = `d|${locale}|${JSON.stringify(options)}`
  if (!cache.has(key)) cache.set(key, new Intl.DateTimeFormat(INTL_LOCALE[locale], options))
  return cache.get(key) as Intl.DateTimeFormat
}

/** `signed` prefixes +/− in a locale-correct, bidi-safe way (e.g. for surcharges). */
export const formatMoney = (money: Money, locale: LocaleCode, signed = false) =>
  numberFormat(locale, {
    style: 'currency',
    currency: money.currency,
    maximumFractionDigits: 0,
    signDisplay: signed ? 'exceptZero' : 'auto',
  }).format(money.amount)

export const formatNumber = (value: number, locale: LocaleCode, maximumFractionDigits = 1) =>
  numberFormat(locale, { maximumFractionDigits }).format(value)

/** `signed` prefixes +/− — use for changes, not for shares. */
export const formatPercent = (ratio: number, locale: LocaleCode, signed = false) =>
  numberFormat(locale, { style: 'percent', maximumFractionDigits: 1, signDisplay: signed ? 'exceptZero' : 'auto' }).format(ratio)

export const formatRange = (range: NumericRange, locale: LocaleCode, unit?: string) => {
  const body =
    range.min === range.max
      ? formatNumber(range.min, locale)
      : `${formatNumber(range.min, locale)}–${formatNumber(range.max, locale)}`
  return unit ? `${body} ${unit}` : body
}

/** Parses date-only strings as local dates so "2026-12-01" never shifts a day across time zones. */
function parseDate(value: ISODateString): Date {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(`${value}T00:00:00`) : new Date(value)
}

export const formatDate = (value: ISODateString, locale: LocaleCode) =>
  dateFormat(locale, { day: '2-digit', month: '2-digit', year: 'numeric' }).format(parseDate(value))

export const formatDateTime = (value: ISODateString, locale: LocaleCode) =>
  dateFormat(locale, { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(
    parseDate(value),
  )
