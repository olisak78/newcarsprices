import { AlertTriangle, CheckCircle2, CircleSlash, Clock, Loader2, XCircle, type LucideIcon } from 'lucide-react'
import { useLocale } from '../../hooks/useLocale'
import type { CollectionState } from '../../types'
import { Badge, type BadgeTone } from './Badge'

const PRESENTATION: Record<CollectionState, { icon: LucideIcon; tone: BadgeTone }> = {
  healthy: { icon: CheckCircle2, tone: 'good' },
  running: { icon: Loader2, tone: 'accent' },
  incomplete: { icon: AlertTriangle, tone: 'warning' },
  needs_attention: { icon: AlertTriangle, tone: 'warning' },
  stale: { icon: Clock, tone: 'warning' },
  failed: { icon: XCircle, tone: 'critical' },
  disabled: { icon: CircleSlash, tone: 'neutral' },
}

/** Status always pairs color with an icon and a text label — never color alone. */
export function CollectionStatusBadge({ state }: { state: CollectionState }) {
  const { t } = useLocale()
  const { icon: Icon, tone } = PRESENTATION[state]
  return (
    <Badge tone={tone} icon={<Icon aria-hidden className="size-3" />}>
      {t(`collection.${state}`)}
    </Badge>
  )
}
