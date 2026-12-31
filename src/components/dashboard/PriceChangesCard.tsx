import { useId } from 'react'
import { Link } from 'react-router'
import { paths } from '../../app/paths'
import { useLocale } from '../../hooks/useLocale'
import type { PriceChange } from '../../types'
import { localize } from '../../utils/localize'
import { Card, CardHeader } from '../common/Card'
import { PriceDelta } from '../common/PriceDelta'
import { EmptyState } from '../common/States'

export function PriceChangesCard({ changes }: { changes: PriceChange[] }) {
  const { t, locale, format } = useLocale()
  const titleId = useId()
  const th = 'px-5 py-2.5 text-start text-xs font-medium text-muted'

  return (
    <Card as="section" aria-labelledby={titleId} className="overflow-hidden">
      <CardHeader title={t('dashboard.priceChanges.title')} titleId={titleId} />
      {changes.length === 0 ? (
        <EmptyState title={t('dashboard.priceChanges.empty')} />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[40rem] text-sm">
            <caption className="sr-only">{t('dashboard.priceChanges.title')}</caption>
            <thead className="bg-surface-muted/60">
              <tr>
                <th scope="col" className={th}>{t('dashboard.priceChanges.vehicle')}</th>
                <th scope="col" className={`${th} text-end`}>{t('dashboard.priceChanges.previous')}</th>
                <th scope="col" className={`${th} text-end`}>{t('dashboard.priceChanges.current')}</th>
                <th scope="col" className={th}>{t('dashboard.priceChanges.change')}</th>
                <th scope="col" className={th}>{t('dashboard.priceChanges.date')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {changes.map((c) => (
                <tr key={`${c.versionId}-${c.changedAt}`} className="transition-colors hover:bg-surface-hover">
                  <td className="px-5 py-3">
                    <Link to={paths.vehicle(c.modelId)} className="font-medium text-fg hover:text-accent">
                      {localize(c.manufacturerName, locale)} <bdi dir="auto">{c.modelName}</bdi>
                    </Link>
                    {c.versionName && <p className="text-xs text-muted">{c.versionName}</p>}
                  </td>
                  <td className="px-5 py-3 text-end text-muted tabular-nums line-through decoration-subtle/60">
                    {format.money(c.previousPrice)}
                  </td>
                  <td className="px-5 py-3 text-end font-semibold text-fg tabular-nums">{format.money(c.currentPrice)}</td>
                  <td className="px-5 py-3">
                    <PriceDelta previous={c.previousPrice} current={c.currentPrice} />
                  </td>
                  <td className="px-5 py-3 whitespace-nowrap text-muted tabular-nums">{format.date(c.changedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  )
}
