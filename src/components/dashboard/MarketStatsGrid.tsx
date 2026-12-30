import { Car, Factory, Fuel, Leaf, PlugZap } from 'lucide-react'
import { useLocale } from '../../hooks/useLocale'
import type { MarketTotals } from '../../types'
import { StatTile } from '../common/StatTile'

export function MarketStatsGrid({ totals }: { totals: MarketTotals }) {
  const { t, format } = useLocale()
  const share = (count: number) =>
    t('dashboard.stat.shareOfModels', { share: format.percent(totals.models ? count / totals.models : 0) })

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
      <StatTile icon={Factory} label={t('dashboard.stat.manufacturers')} value={format.number(totals.manufacturers)} />
      <StatTile
        icon={Car}
        label={t('dashboard.stat.models')}
        value={format.number(totals.models)}
        hint={t('dashboard.stat.modelsHint', { count: format.number(totals.versions) })}
      />
      <StatTile icon={PlugZap} label={t('dashboard.stat.electric')} value={format.number(totals.electricModels)} hint={share(totals.electricModels)} />
      <StatTile icon={Leaf} label={t('dashboard.stat.hybrid')} value={format.number(totals.hybridModels)} hint={t('dashboard.stat.hybridHint')} />
      <StatTile className="col-span-2 md:col-span-1" icon={Fuel} label={t('dashboard.stat.combustion')} value={format.number(totals.combustionModels)} hint={share(totals.combustionModels)} />
    </div>
  )
}
