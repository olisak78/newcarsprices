import type { ISODateString } from './common'
import type { PriceChange } from './pricing'
import type { BodyCategory, Powertrain, VehicleModelSummary } from './vehicle'

export interface MarketTotals {
  manufacturers: number
  models: number
  versions: number
  /** Models offering at least one fully electric version. */
  electricModels: number
  /** Models offering at least one hybrid, mild-hybrid or plug-in hybrid version. */
  hybridModels: number
  /** Models offering at least one petrol or diesel version. */
  combustionModels: number
}

export interface CountBy<K extends string> {
  key: K
  count: number
}

/** Response of the dashboard overview endpoint. */
export interface MarketSummary {
  totals: MarketTotals
  /** Number of models offering each powertrain. A model may be counted under several. */
  modelsByPowertrain: CountBy<Powertrain>[]
  modelsByCategory: CountBy<BodyCategory>[]
  recentModels: VehicleModelSummary[]
  recentPriceChanges: PriceChange[]
  generatedAt: ISODateString
  /** True when the summary is built from mock data. */
  isMockData: boolean
}
