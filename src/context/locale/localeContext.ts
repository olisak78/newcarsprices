import { createContext } from 'react'
import type { MessageKey, MessageParams, PluralKey } from '../../i18n'
import type { ISODateString, LocaleCode, Money, NumericRange } from '../../types'

export interface Formatters {
  money: (money: Money, signed?: boolean) => string
  number: (value: number, maximumFractionDigits?: number) => string
  percent: (ratio: number, signed?: boolean) => string
  range: (range: NumericRange, unit?: string) => string
  date: (value: ISODateString) => string
  dateTime: (value: ISODateString) => string
}

export interface LocaleContextValue {
  locale: LocaleCode
  dir: 'ltr' | 'rtl'
  setLocale: (locale: LocaleCode) => void
  t: (key: MessageKey, params?: MessageParams) => string
  /** Plural-aware lookup: `plural('common.models', 3)` → "3 models". */
  plural: (key: PluralKey, count: number, params?: MessageParams) => string
  format: Formatters
}

export const LocaleContext = createContext<LocaleContextValue | null>(null)
