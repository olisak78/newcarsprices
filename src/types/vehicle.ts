import type { EntityId, ISODateString, LocalizedText, Money, NumericRange } from './common'
import type { DataProvenance } from './dataSource'
import type { AdditionalCost, PriceHistoryEntry, VehiclePrice } from './pricing'
import type { VehicleSpecifications } from './specifications'

export const POWERTRAINS = ['petrol', 'diesel', 'mild_hybrid', 'hybrid', 'plug_in_hybrid', 'electric'] as const
export type Powertrain = (typeof POWERTRAINS)[number]

export const BODY_CATEGORIES = [
  'city_car',
  'hatchback',
  'sedan',
  'liftback',
  'station_wagon',
  'crossover',
  'suv',
  'mpv',
  'coupe',
  'pickup',
  'van',
] as const
export type BodyCategory = (typeof BODY_CATEGORIES)[number]

export type VehicleModelStatus = 'active' | 'upcoming' | 'discontinued'

export type VehicleImageKind = 'exterior' | 'interior' | 'detail'

export interface VehicleImage {
  url: string
  alt: LocalizedText
  kind: VehicleImageKind
  sourceUrl: string | null
}

/**
 * A trim level / version of a model. Each version has its own price and
 * full specification set, because trims in the Israeli market frequently differ
 * in engine, battery, safety level and equipment — not only in price.
 */
export interface VehicleVersion {
  id: EntityId
  modelId: EntityId
  name: string
  /** Manufacturer or importer trim code, when published. */
  code?: string | null
  /** Null when the source does not state the powertrain per trim. */
  powertrain: Powertrain | null
  price: VehiclePrice | null
  specifications: VehicleSpecifications
  isAvailable: boolean
  provenance: DataProvenance
}

/** Full model as returned by the detail endpoint. */
export interface VehicleModel {
  id: EntityId
  slug: string
  manufacturerId: EntityId
  name: string
  modelYear: number | null
  /** Null when the source does not state the body type. */
  category: BodyCategory | null
  status: VehicleModelStatus
  description: LocalizedText | null
  images: VehicleImage[]
  versions: VehicleVersion[]
  /**
   * "Starting from" price as advertised on a listing page. Used when individual trims
   * have not been collected yet; trim prices take precedence when present.
   */
  listedStartingPrice: VehiclePrice | null
  /** Powertrains shown on a listing page; trim powertrains take precedence when trims are collected. */
  listedPowertrains: Powertrain[]
  /** Official model page, when known. */
  officialUrl: string | null
  /** When the system first detected the model on the Israeli market. */
  firstSeenAt: ISODateString
  updatedAt: ISODateString
  provenance: DataProvenance
}

/** Headline figures for list cards, derived from all versions of a model. */
export interface VehicleKeySpecs {
  powerHp: NumericRange | null
  electricRangeKm: NumericRange | null
  acceleration0to100S: NumericRange | null
  seats: number | null
  trunkCapacityL: number | null
}

/** Compact trim row for list cards. */
export interface VehicleTrimSummary {
  id: EntityId
  name: string
  price: Money | null
  /** Price plus published additional costs; null when there are none. */
  total: Money | null
}

/** Lightweight model representation for lists, cards and dashboards. */
export interface VehicleModelSummary {
  id: EntityId
  slug: string
  manufacturerId: EntityId
  manufacturerName: LocalizedText
  manufacturerSlug: string
  name: string
  modelYear: number | null
  category: BodyCategory | null
  status: VehicleModelStatus
  powertrains: Powertrain[]
  startingPrice: Money | null
  /** Published extras for the starting price, e.g. licensing fee. */
  startingPriceAdditionalCosts: AdditionalCost[]
  startingPriceConditions: LocalizedText | null
  /** Starting price plus its published additional costs; null when there are none. */
  startingPriceTotal: Money | null
  officialUrl: string | null
  versionCount: number
  /** Available trims, cheapest first. */
  trims: VehicleTrimSummary[]
  image: VehicleImage | null
  keySpecs: VehicleKeySpecs
  firstSeenAt: ISODateString
  updatedAt: ISODateString
  origin: DataProvenance['origin']
}

export interface VehiclePriceHistory {
  modelId: EntityId
  entries: PriceHistoryEntry[]
}
