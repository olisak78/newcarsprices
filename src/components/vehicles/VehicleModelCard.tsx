import { useLocale } from '../../hooks/useLocale'
import type { VehicleModelSummary } from '../../types'
import { localize } from '../../utils/localize'
import { Badge } from '../common/Badge'
import { Card } from '../common/Card'
import { DataOriginBadge } from '../common/DataOriginBadge'
import { ExternalLink } from '../common/ExternalLink'
import { PowertrainBadge } from '../common/PowertrainBadge'
import { VehicleImage } from '../common/VehicleImage'

function KeySpecs({ model }: { model: VehicleModelSummary }) {
  const { t, format } = useLocale()
  const { powerHp, electricRangeKm, seats } = model.keySpecs
  const items = [
    powerHp && format.range(powerHp, t('unit.hp')),
    electricRangeKm && t('vehicle.electricRange', { range: format.range(electricRangeKm, t('unit.km')) }),
    seats && t('vehicle.seats', { count: seats }),
  ].filter(Boolean)
  if (items.length === 0) return <p className="text-xs text-subtle">{t('vehicle.specsNotCollected')}</p>
  return <p className="text-xs text-muted">{items.join(' · ')}</p>
}

export function VehicleModelCard({ model }: { model: VehicleModelSummary }) {
  const { t, locale, format } = useLocale()
  const manufacturer = localize(model.manufacturerName, locale)
  const conditions = localize(model.startingPriceConditions, locale)

  return (
    <Card as="article" className="flex w-full flex-col overflow-hidden transition-shadow hover:shadow-md">
      <VehicleImage
        image={model.image}
        category={model.category}
        label={`${manufacturer} ${model.name}`}
        className="aspect-[16/10] w-full border-b border-border"
      />
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-semibold text-fg">
            {/* Source names may be Hebrew or English; isolate them so punctuation like "C-HR+" stays put. */}
            <bdi dir="auto">{model.name}</bdi>
          </h3>
          <DataOriginBadge origin={model.origin} />
        </div>

        {(model.category || model.powertrains.length > 0) && (
          <div className="flex flex-wrap gap-1.5">
            {model.category && <Badge>{t(`category.${model.category}`)}</Badge>}
            {model.powertrains.map((p) => (
              <PowertrainBadge key={p} powertrain={p} />
            ))}
          </div>
        )}

        <div>
          {model.startingPrice ? (
            <>
              <p className="text-xs text-subtle">{t('vehicle.startingFrom')}</p>
              <p className="text-xl font-semibold tracking-tight text-fg tabular-nums">{format.money(model.startingPrice)}</p>
              {model.startingPriceAdditionalCosts.map((cost) => (
                <p key={cost.kind} className="text-xs text-muted tabular-nums">
                  {localize(cost.label, locale)}: <bdi>{format.money(cost.amount, true)}</bdi>
                </p>
              ))}
              {model.startingPriceTotal && (
                <p className="mt-1 flex items-baseline justify-between gap-2 border-t border-dashed border-border pt-1.5 text-sm">
                  <span className="text-muted">{t('vehicle.totalPrice')}</span>
                  <span className="font-semibold text-fg tabular-nums">{format.money(model.startingPriceTotal)}</span>
                </p>
              )}
              {conditions && (
                <Badge tone="accent" className="mt-2">
                  {conditions}
                </Badge>
              )}
            </>
          ) : (
            <p className="text-sm text-muted">{t('common.priceNotPublished')}</p>
          )}
        </div>

        <KeySpecs model={model} />

        {model.officialUrl && (
          <div className="mt-auto border-t border-border pt-3 text-sm">
            <ExternalLink href={model.officialUrl}>{t('vehicle.officialPage')}</ExternalLink>
          </div>
        )}
      </div>
    </Card>
  )
}
