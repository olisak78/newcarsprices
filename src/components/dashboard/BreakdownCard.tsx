import { useId } from 'react'
import { useLocale } from '../../hooks/useLocale'
import { Card, CardHeader } from '../common/Card'
import { RankedBarList, type RankedBarItem } from '../common/RankedBarList'
import { EmptyState } from '../common/States'

interface BreakdownCardProps {
  title: string
  note?: string
  items: RankedBarItem[]
  total: number
}

export function BreakdownCard({ title, note, items, total }: BreakdownCardProps) {
  const { format, plural } = useLocale()
  const titleId = useId()
  return (
    <Card as="section" aria-labelledby={titleId}>
      <CardHeader title={title} titleId={titleId} description={note} />
      <div className="p-5">
        {items.length === 0 ? (
          <EmptyState />
        ) : (
          <RankedBarList
            items={items}
            max={total}
            formatValue={(v) => format.number(v)}
            valueLabel={(item) => `${item.label}: ${plural('common.models', item.value)}`}
          />
        )}
      </div>
    </Card>
  )
}
