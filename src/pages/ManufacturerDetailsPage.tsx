import { Link, useParams } from 'react-router'
import { paths } from '../app/paths'
import { Card } from '../components/common/Card'
import { DataSourceBanner } from '../components/common/DataSourceBanner'
import { EmptyState, ErrorState, LoadingRegion, Skeleton } from '../components/common/States'
import { ManufacturerHeader } from '../components/manufacturers/ManufacturerHeader'
import { VehicleModelCard } from '../components/vehicles/VehicleModelCard'
import { useLocale } from '../hooks/useLocale'
import { useManufacturerDetails } from '../hooks/useManufacturerDetails'
import { isNotFound } from '../services'
import type { ManufacturerSummary } from '../types'
import { localize } from '../utils/localize'

function SourceNotice({ manufacturer: m }: { manufacturer: ManufacturerSummary }) {
  const { t, locale, format } = useLocale()
  if (m.dataOrigin === 'mock') {
    return <DataSourceBanner tone="mock">{t('dataSource.bannerManufacturerMock', { name: localize(m.name, locale) })}</DataSourceBanner>
  }
  const source = m.sources[0]?.url ?? m.officialWebsiteUrl
  const date = m.collection.lastSuccessAt
  return (
    <DataSourceBanner tone="live">
      {t('dataSource.bannerManufacturerLive', {
        source: new URL(source).host.replace(/^www\./, ''),
        date: date ? format.dateTime(date) : '—',
      })}
    </DataSourceBanner>
  )
}

function ModelGridSkeleton() {
  return (
    <LoadingRegion className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }, (_, i) => (
        <Card key={i} className="overflow-hidden">
          <Skeleton className="aspect-[16/10] w-full rounded-none" />
          <div className="space-y-3 p-4">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-7 w-28" />
          </div>
        </Card>
      ))}
    </LoadingRegion>
  )
}

export function ManufacturerDetailsPage() {
  const { slug = '' } = useParams()
  const { t } = useLocale()
  const { manufacturer, models } = useManufacturerDetails(slug)

  if (manufacturer.status === 'error') {
    return (
      <Card>
        {isNotFound(manufacturer.error) ? (
          <EmptyState
            title={t('manufacturer.notFoundTitle')}
            description={t('manufacturer.notFoundBody')}
            action={
              <Link to={paths.dashboard()} className="mt-2 text-sm font-medium text-accent hover:underline">
                {t('manufacturer.backToDashboard')}
              </Link>
            }
          />
        ) : (
          <ErrorState onRetry={manufacturer.reload} />
        )}
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {manufacturer.status === 'loading' ? (
        <LoadingRegion className="flex items-center gap-4">
          <Skeleton className="size-14" />
          <div className="space-y-2">
            <Skeleton className="h-7 w-40" />
            <Skeleton className="h-4 w-64" />
          </div>
        </LoadingRegion>
      ) : (
        <>
          <ManufacturerHeader manufacturer={manufacturer.data} />
          <SourceNotice manufacturer={manufacturer.data} />
        </>
      )}

      <section aria-labelledby="models-heading" className="space-y-3">
        <h2 id="models-heading" className="text-sm font-semibold text-fg">
          {t('manufacturer.modelsTitle')}
        </h2>
        {models.status === 'loading' && <ModelGridSkeleton />}
        {models.status === 'error' && (
          <Card>
            <ErrorState onRetry={models.reload} />
          </Card>
        )}
        {models.status === 'success' &&
          (models.data.length === 0 ? (
            <Card>
              <EmptyState title={t('manufacturer.noModels')} />
            </Card>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {models.data.map((m) => (
                <li key={m.id} className="flex">
                  <VehicleModelCard model={m} />
                </li>
              ))}
            </ul>
          ))}
      </section>
    </div>
  )
}
