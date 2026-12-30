import { BatteryCharging, Fuel, Leaf, PlugZap, type LucideIcon } from 'lucide-react'
import { useLocale } from '../../hooks/useLocale'
import type { Powertrain } from '../../types'
import { Badge, type BadgeTone } from './Badge'

const PRESENTATION: Record<Powertrain, { icon: LucideIcon; tone: BadgeTone }> = {
  electric: { icon: PlugZap, tone: 'accent' },
  plug_in_hybrid: { icon: BatteryCharging, tone: 'accent' },
  hybrid: { icon: Leaf, tone: 'neutral' },
  mild_hybrid: { icon: Leaf, tone: 'neutral' },
  petrol: { icon: Fuel, tone: 'neutral' },
  diesel: { icon: Fuel, tone: 'neutral' },
}

export function PowertrainBadge({ powertrain }: { powertrain: Powertrain }) {
  const { t } = useLocale()
  const { icon: Icon, tone } = PRESENTATION[powertrain]
  return (
    <Badge tone={tone} icon={<Icon aria-hidden className="size-3" />}>
      {t(`powertrain.${powertrain}`)}
    </Badge>
  )
}
