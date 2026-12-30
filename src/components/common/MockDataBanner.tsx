import { FlaskConical } from 'lucide-react'
import { useLocale } from '../../hooks/useLocale'
import { serviceConfig } from '../../services'

/** Visible whenever the app runs on mock data, so illustrative figures are never mistaken for real ones. */
export function MockDataBanner() {
  const { t } = useLocale()
  if (serviceConfig.mode !== 'mock') return null
  return (
    <div className="flex items-start gap-2 rounded-lg border border-warning/30 bg-warning-soft px-3 py-2 text-xs text-warning">
      <FlaskConical aria-hidden className="mt-px size-3.5 shrink-0" />
      <p>{t('common.mockBanner')}</p>
    </div>
  )
}
