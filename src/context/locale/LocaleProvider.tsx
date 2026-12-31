import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { interpolate, LOCALE_DIRECTION, messages, type MessageKey, type MessageParams, type PluralKey } from '../../i18n'
import type { LocaleCode } from '../../types'
import * as fmt from '../../utils/format'
import { readStorage, STORAGE_KEYS, writeStorage } from '../../utils/storage'
import { LocaleContext, type LocaleContextValue } from './localeContext'

const readLocale = (): LocaleCode => (readStorage(STORAGE_KEYS.locale) === 'he' ? 'he' : 'en')

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<LocaleCode>(readLocale)
  const dir = LOCALE_DIRECTION[locale]

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = dir
    writeStorage(STORAGE_KEYS.locale, locale)
  }, [locale, dir])

  const t = useCallback(
    (key: MessageKey, params?: MessageParams) => interpolate(messages[locale][key] ?? messages.en[key], params),
    [locale],
  )

  const plural = useCallback(
    (key: PluralKey, count: number, params?: MessageParams) => {
      const form = new Intl.PluralRules(fmt.INTL_LOCALE[locale]).select(count) === 'one' ? 'one' : 'other'
      return t(`${key}.${form}` as MessageKey, { count: fmt.formatNumber(count, locale), ...params })
    },
    [locale, t],
  )

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      dir,
      setLocale,
      t,
      plural,
      format: {
        money: (m, signed) => fmt.formatMoney(m, locale, signed),
        number: (v, digits) => fmt.formatNumber(v, locale, digits),
        percent: (r, signed) => fmt.formatPercent(r, locale, signed),
        range: (r, unit) => fmt.formatRange(r, locale, unit),
        date: (d) => fmt.formatDate(d, locale),
        dateTime: (d) => fmt.formatDateTime(d, locale),
      },
    }),
    [locale, dir, t, plural],
  )

  return <LocaleContext value={value}>{children}</LocaleContext>
}
