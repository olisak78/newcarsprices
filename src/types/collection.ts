import type { EntityId, ISODateString } from './common'
import type { DataCollectionLog, DataCollectionStatus } from './monitoring'
import type { PriceHistoryEntry } from './pricing'
import type { VehicleModel } from './vehicle'

/**
 * Output of a manufacturer adapter run, persisted between runs.
 * Today this is a JSON file written by the local collector (collector/); the future backend
 * will store the same information in its database.
 */
export interface CollectedManufacturerSnapshot {
  schemaVersion: 1
  manufacturerId: EntityId
  adapterId: string
  sourceUrl: string
  /** First run whose data was published. Models found in that run are the baseline, not "new". */
  baselineCollectedAt: ISODateString
  /** Last run whose data passed validation and was published. */
  publishedAt: ISODateString
  /** Published, validated models. Never replaced by a run that failed validation. */
  models: VehicleModel[]
  priceHistory: PriceHistoryEntry[]
  status: DataCollectionStatus
  /** Most recent run, published or not. */
  lastRun: DataCollectionLog
}
