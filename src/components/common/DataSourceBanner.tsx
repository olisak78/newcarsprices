import { FlaskConical, RadioTower } from 'lucide-react'
import type { ReactNode } from 'react'
import { useLocale } from '../../hooks/useLocale'
import { cn } from '../../utils/cn'

interface DataSourceBannerProps {
  tone: 'mock' | 'live'
  children: ReactNode
}

/** Explains where the data on screen comes from. Shown wherever mock and real data may be mixed. */
export function DataSourceBanner({ tone, children }: DataSourceBannerProps) {
  const Icon = tone === 'live' ? RadioTower : FlaskConical
  return (
    <div
      className={cn(
        'flex items-start gap-2 rounded-lg border px-3 py-2 text-xs',
        tone === 'live' ? 'border-good/30 bg-good-soft text-good' : 'border-warning/30 bg-warning-soft text-warning',
      )}
    >
      <Icon aria-hidden className="mt-px size-3.5 shrink-0" />
      <p>{children}</p>
    </div>
  )
}

/** Dashboard banner: names the manufacturers backed by real data. */
export function CatalogueSourceBanner({ liveManufacturerNames }: { liveManufacturerNames: string[] }) {
  const { t, locale } = useLocale()
  if (liveManufacturerNames.length === 0) return <DataSourceBanner tone="mock">{t('common.mockBanner')}</DataSourceBanner>
  const live = new Intl.ListFormat(locale === 'he' ? 'he-IL' : 'en', { type: 'conjunction' }).format(liveManufacturerNames)
  return <DataSourceBanner tone="mock">{t('dataSource.bannerMixed', { live })}</DataSourceBanner>
}
