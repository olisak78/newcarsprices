import type { LocaleCode } from '../types'
import { en, type MessageKey } from './en'
import { he } from './he'

export type { MessageKey }

export const messages: Record<LocaleCode, Record<MessageKey, string>> = { en, he }

export const LOCALE_DIRECTION: Record<LocaleCode, 'ltr' | 'rtl'> = { en: 'ltr', he: 'rtl' }

/** Keys that have `.one` / `.other` plural forms, addressed by their base, e.g. "common.models". */
export type PluralKey = MessageKey extends infer K ? (K extends `${infer Base}.other` ? Base : never) : never

export type MessageParams = Record<string, string | number>

export function interpolate(template: string, params?: MessageParams): string {
  if (!params) return template
  return template.replace(/\{(\w+)\}/g, (match, name: string) => (name in params ? String(params[name]) : match))
}
