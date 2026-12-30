import { FlaskConical, PencilLine, RadioTower, type LucideIcon } from 'lucide-react'
import { useLocale } from '../../hooks/useLocale'
import type { DataOrigin } from '../../types'
import { Badge, type BadgeTone } from './Badge'

const PRESENTATION: Record<DataOrigin, { icon: LucideIcon; tone: BadgeTone }> = {
  automatic: { icon: RadioTower, tone: 'good' },
  manual: { icon: PencilLine, tone: 'accent' },
  mock: { icon: FlaskConical, tone: 'warning' },
}

/** Marks where a record's data came from, so mock figures are never mistaken for real ones. */
export function DataOriginBadge({ origin }: { origin: DataOrigin }) {
  const { t } = useLocale()
  const { icon: Icon, tone } = PRESENTATION[origin]
  return (
    <Badge tone={tone} icon={<Icon aria-hidden className="size-3" />}>
      {t(`origin.${origin}`)}
    </Badge>
  )
}
