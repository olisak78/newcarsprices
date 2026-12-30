import { useId } from 'react'
import { Link } from 'react-router'
import { paths } from '../../app/paths'
import { useLocale } from '../../hooks/useLocale'
import type { ManufacturerSummary } from '../../types'
import { localize } from '../../utils/localize'
import { Card, CardHeader } from '../common/Card'
import { CollectionStatusBadge } from '../common/CollectionStatusBadge'
import { DataOriginBadge } from '../common/DataOriginBadge'
import { ManufacturerLogo } from '../common/ManufacturerLogo'

function ManufacturerTile({ manufacturer: m }: { manufacturer: ManufacturerSummary }) {
  const { t, locale, format, plural } = useLocale()
  const name = localize(m.name, locale)
  return (
    <li>
      <Link
        to={paths.manufacturer(m.slug)}
        className="flex h-full flex-col gap-3 rounded-lg border border-border p-3 transition-colors hover:border-border-strong hover:bg-surface-hover"
      >
        <div className="flex items-center gap-3">
          <ManufacturerLogo name={m.name.en} logoUrl={m.logoUrl} brandColor={m.brandColor} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-fg">{name}</p>
            <p className="text-xs text-muted">{plural('common.models', m.modelCount)}</p>
          </div>
          <DataOriginBadge origin={m.dataOrigin} />
        </div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-muted tabular-nums">
            {m.startingPrice
              ? t('dashboard.manufacturers.startingFrom', { price: format.money(m.startingPrice) })
              : t('common.priceNotPublished')}
          </span>
          <CollectionStatusBadge state={m.collection.state} />
        </div>
      </Link>
    </li>
  )
}

export function ManufacturersOverview({ manufacturers }: { manufacturers: ManufacturerSummary[] }) {
  const { t } = useLocale()
  const titleId = useId()
  return (
    <Card as="section" aria-labelledby={titleId}>
      <CardHeader
        title={t('dashboard.manufacturers.title')}
        titleId={titleId}
        action={
          <Link to={paths.manufacturers()} className="text-xs font-medium text-accent hover:underline">
            {t('common.viewAll')}
          </Link>
        }
      />
      <ul className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2 lg:grid-cols-4">
        {manufacturers.map((m) => (
          <ManufacturerTile key={m.id} manufacturer={m} />
        ))}
      </ul>
    </Card>
  )
}
