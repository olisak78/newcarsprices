import type { EntityId, ISODateString, LocalizedText, Money } from './common'
import type { DataProvenance } from './dataSource'

export type AdditionalCostKind = 'licensing_fee' | 'delivery' | 'metallic_paint' | 'registration' | 'other'

/** Officially published extra cost on top of the list price. */
export interface AdditionalCost {
  kind: AdditionalCostKind
  label: LocalizedText
  amount: Money
}

/** Current list price of one vehicle version. */
export interface VehiclePrice {
  listPrice: Money
  validFrom: ISODateString
  validUntil: ISODateString | null
  additionalCosts: AdditionalCost[]
  provenance: DataProvenance
}

/** One point in a version's price history. Entries are append-only. */
export interface PriceHistoryEntry {
  versionId: EntityId
  price: Money
  effectiveFrom: ISODateString
  recordedAt: ISODateString
  origin: DataProvenance['origin']
}

/** A detected change between two consecutive prices of a version. */
export interface PriceChange {
  manufacturerId: EntityId
  manufacturerName: LocalizedText
  modelId: EntityId
  modelName: string
  versionId: EntityId
  versionName: string
  previousPrice: Money
  currentPrice: Money
  changedAt: ISODateString
}
