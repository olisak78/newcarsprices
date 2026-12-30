import { useLocale } from '../../hooks/useLocale'
import type { ManufacturerSummary } from '../../types'
import { localize } from '../../utils/localize'
import { CollectionStatusBadge } from '../common/CollectionStatusBadge'
import { DataOriginBadge } from '../common/DataOriginBadge'
import { ExternalLink } from '../common/ExternalLink'
import { ManufacturerLogo } from '../common/ManufacturerLogo'

export function ManufacturerHeader({ manufacturer: m }: { manufacturer: ManufacturerSummary }) {
  const { t, locale, format, plural } = useLocale()
  const lastSuccess = m.collection.lastSuccessAt
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <ManufacturerLogo name={m.name.en} logoUrl={m.logoUrl} brandColor={m.brandColor} size="lg" />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-semibold tracking-tight text-fg">{localize(m.name, locale)}</h1>
          <DataOriginBadge origin={m.dataOrigin} />
          <CollectionStatusBadge state={m.collection.state} />
        </div>
        <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted">
          <span>{plural('common.models', m.modelCount)}</span>
          {m.distributor && <span>{t('manufacturer.distributor', { name: localize(m.distributor.name, locale) })}</span>}
          <span>{lastSuccess ? t('manufacturer.lastSuccess', { date: format.dateTime(lastSuccess) }) : t('manufacturer.neverUpdated')}</span>
        </p>
      </div>
      <ExternalLink href={m.officialWebsiteUrl} className="text-sm">
        {t('manufacturer.officialWebsite')}
      </ExternalLink>
    </header>
  )
}
