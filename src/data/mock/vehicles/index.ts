// MOCK DATA — aggregated mock catalogue. Replace with backend responses via the service layer.
import type { MockModelRecord } from '../builders'
import { bydModels } from './byd'
import { hyundaiModels } from './hyundai'
import { kiaModels } from './kia'
import { mazdaModels } from './mazda'
import { mgModels } from './mg'
import { skodaModels } from './skoda'
import { toyotaModels } from './toyota'
import { volkswagenModels } from './volkswagen'

const records: MockModelRecord[] = [
  ...mazdaModels,
  ...toyotaModels,
  ...hyundaiModels,
  ...kiaModels,
  ...skodaModels,
  ...volkswagenModels,
  ...bydModels,
  ...mgModels,
]

export const mockVehicleModels = records.map((r) => r.model)
export const mockPriceHistory = records.flatMap((r) => r.priceHistory)
