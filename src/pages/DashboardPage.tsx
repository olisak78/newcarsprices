import { useMemo } from 'react'
import { BreakdownCard } from '../components/dashboard/BreakdownCard'
import { DashboardSkeleton } from '../components/dashboard/DashboardSkeleton'
import { ManufacturersOverview } from '../components/dashboard/ManufacturersOverview'
import { MarketStatsGrid } from '../components/dashboard/MarketStatsGrid'
import { PriceChangesCard } from '../components/dashboard/PriceChangesCard'
import { RecentModelsCard } from '../components/dashboard/RecentModelsCard'
import { CatalogueSourceBanner } from '../components/common/DataSourceBanner'
import { PageHeader } from '../components/common/PageHeader'
import { Card } from '../components/common/Card'
import { ErrorState } from '../components/common/States'
import { useLocale } from '../hooks/useLocale'
import { useManufacturers } from '../hooks/useManufacturers'
import { useMarketSummary } from '../hooks/useMarketSummary'
import { localize } from '../utils/localize'

export function DashboardPage() {
  const { t, locale, format } = useLocale()
  const summary = useMarketSummary()
  const manufacturers = useManufacturers()

  const breakdowns = useMemo(() => {
    if (!summary.data) return null
    return {
      powertrain: summary.data.modelsByPowertrain.map((c) => ({ key: c.key, label: t(`powertrain.${c.key}`), value: c.count })),
      category: summary.data.modelsByCategory.map((c) => ({ key: c.key, label: t(`category.${c.key}`), value: c.count })),
    }
  }, [summary.data, t])

  return (
    <div className="space-y-6">
      <PageHeader
        title={t('dashboard.title')}
        description={t('dashboard.subtitle')}
        meta={summary.data && t('dashboard.generatedAt', { date: format.dateTime(summary.data.generatedAt) })}
      />
      {manufacturers.status === 'success' && (
        <CatalogueSourceBanner
          liveManufacturerNames={manufacturers.data.filter((m) => m.dataOrigin === 'automatic').map((m) => localize(m.name, locale))}
        />
      )}

      {summary.status === 'loading' && <DashboardSkeleton />}
      {summary.status === 'error' && (
        <Card>
          <ErrorState onRetry={summary.reload} />
        </Card>
      )}
      {summary.status === 'success' && breakdowns && (
        <>
          <MarketStatsGrid totals={summary.data.totals} />
          <div className="grid gap-6 lg:grid-cols-2">
            <BreakdownCard
              title={t('dashboard.powertrain.title')}
              note={t('dashboard.powertrain.note')}
              items={breakdowns.powertrain}
              total={summary.data.totals.models}
            />
            <BreakdownCard title={t('dashboard.category.title')} items={breakdowns.category} total={summary.data.totals.models} />
          </div>
          <div className="grid gap-6 xl:grid-cols-5">
            <div className="min-w-0 xl:col-span-2">
              <RecentModelsCard models={summary.data.recentModels} />
            </div>
            <div className="min-w-0 xl:col-span-3">
              <PriceChangesCard changes={summary.data.recentPriceChanges} />
            </div>
          </div>
        </>
      )}

      {manufacturers.status === 'success' && <ManufacturersOverview manufacturers={manufacturers.data} />}
      {manufacturers.status === 'error' && (
        <Card>
          <ErrorState onRetry={manufacturers.reload} />
        </Card>
      )}
    </div>
  )
}
