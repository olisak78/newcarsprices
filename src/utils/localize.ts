import type { LocaleCode, LocalizedText } from '../types'

export const localize = (text: LocalizedText | null | undefined, locale: LocaleCode): string =>
  text ? (locale === 'he' ? (text.he ?? text.en) : text.en) : ''
