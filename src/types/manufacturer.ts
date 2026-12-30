import type { EntityId, ISODateString, LocalizedText, Money } from './common'
import type { DataOrigin, DataSource } from './dataSource'
import type { CollectionState } from './monitoring'
import type { BodyCategory, Powertrain } from './vehicle'

export interface Distributor {
  name: LocalizedText
  websiteUrl?: string | null
}

/** Core manufacturer entity as stored by the backend. */
export interface Manufacturer {
  id: EntityId
  slug: string
  name: LocalizedText
  /** ISO 3166-1 alpha-2 country of origin of the brand. */
  countryOfOrigin: string
  /** Official Israeli website for the brand. */
  officialWebsiteUrl: string
  distributor: Distributor | null
  logoUrl: string | null
  /** Brand accent used for logo fallbacks. Hex color. */
  brandColor: string
  /** Identifier of the backend adapter responsible for this manufacturer, e.g. "mazda-il". */
  adapterId: string
  sources: DataSource[]
  isActive: boolean
}

/** Compact collection status embedded in manufacturer listings. */
export interface ManufacturerCollectionSummary {
  state: CollectionState
  lastAttemptAt: ISODateString | null
  lastSuccessAt: ISODateString | null
}

/**
 * Manufacturer with aggregates, as returned by list/detail endpoints.
 * Aggregates are computed by the backend so the frontend never needs the full catalogue.
 */
export interface ManufacturerSummary extends Manufacturer {
  modelCount: number
  categories: BodyCategory[]
  powertrains: Powertrain[]
  startingPrice: Money | null
  collection: ManufacturerCollectionSummary
  /** Where this manufacturer's catalogue data currently comes from. */
  dataOrigin: DataOrigin
}
