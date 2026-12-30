import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { useLocale } from '../../hooks/useLocale'
import type { Money } from '../../types'
import { cn } from '../../utils/cn'

interface PriceDeltaProps {
  previous: Money
  current: Money
}

/** Shows a price change. A decrease is presented as positive (good for buyers); sign + icon carry meaning too. */
export function PriceDelta({ previous, current }: PriceDeltaProps) {
  const { t, format } = useLocale()
  const diff = current.amount - previous.amount
  const decreased = diff < 0
  const Icon = decreased ? ArrowDownRight : ArrowUpRight
  return (
    <span className={cn('inline-flex items-center gap-1 font-medium whitespace-nowrap tabular-nums', decreased ? 'text-good' : 'text-critical')}>
      <Icon aria-hidden className="size-4 shrink-0" />
      <span className="sr-only">{t(decreased ? 'dashboard.priceChanges.decrease' : 'dashboard.priceChanges.increase')}:</span>
      <span dir="ltr">{format.percent(diff / previous.amount, true)}</span>
      <span className="text-xs font-normal text-muted" dir="ltr">
        ({diff > 0 ? '+' : '−'}
        {format.money({ ...current, amount: Math.abs(diff) })})
      </span>
    </span>
  )
}
