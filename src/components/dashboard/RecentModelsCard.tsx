import { ChevronRight } from 'lucide-react'
import { useId } from 'react'
import { Link } from 'react-router'
import { paths } from '../../app/paths'
import { useLocale } from '../../hooks/useLocale'
import type { VehicleModelSummary } from '../../types'
import { localize } from '../../utils/localize'
import { Card, CardHeader } from '../common/Card'
import { PowertrainBadge } from '../common/PowertrainBadge'
import { EmptyState } from '../common/States'
import { VehicleImage } from '../common/VehicleImage'

function RecentModelRow({ model }: { model: VehicleModelSummary }) {
  const { t, locale, format } = useLocale()
  const manufacturer = localize(model.manufacturerName, locale)
  return (
    <li>
      <Link
        to={paths.vehicle(model.id)}
        className="group flex items-center gap-3 px-5 py-3 transition-colors hover:bg-surface-hover"
      >
        <VehicleImage
          image={model.image}
          category={model.category}
          label={`${manufacturer} ${model.name}`}
          className="h-12 w-20 shrink-0 rounded-md"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-fg">
            <span className="text-muted">{manufacturer}</span> <bdi dir="auto">{model.name}</bdi>
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-1.5">
            {model.powertrains.map((p) => (
              <PowertrainBadge key={p} powertrain={p} />
            ))}
            <span className="text-xs text-subtle">{t('dashboard.recentModels.firstSeen', { date: format.date(model.firstSeenAt) })}</span>
          </div>
        </div>
        <div className="shrink-0 text-end">
          {model.startingPrice ? (
            <>
              <p className="text-xs text-subtle">{t('common.from')}</p>
              <p className="text-sm font-semibold text-fg tabular-nums">{format.money(model.startingPrice)}</p>
            </>
          ) : (
            <p className="text-xs text-muted">{t('common.priceNotPublished')}</p>
          )}
        </div>
        <ChevronRight aria-hidden className="size-4 shrink-0 text-subtle transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
      </Link>
    </li>
  )
}

export function RecentModelsCard({ models }: { models: VehicleModelSummary[] }) {
  const { t } = useLocale()
  const titleId = useId()
  return (
    <Card as="section" aria-labelledby={titleId} className="overflow-hidden">
      <CardHeader
        title={t('dashboard.recentModels.title')}
        titleId={titleId}
        action={
          <Link to={paths.vehicles()} className="text-xs font-medium text-accent hover:underline">
            {t('common.viewAll')}
          </Link>
        }
      />
      {models.length === 0 ? (
        <EmptyState title={t('dashboard.recentModels.empty')} />
      ) : (
        <ul className="divide-y divide-border">
          {models.map((m) => (
            <RecentModelRow key={m.id} model={m} />
          ))}
        </ul>
      )}
    </Card>
  )
}
