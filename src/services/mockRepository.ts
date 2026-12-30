/**
 * In-memory view over the mock dataset with the derived aggregates the backend is expected
 * to compute. Used exclusively by mock service implementations.
 */
import { mockCollectionStatuses, mockManufacturers, mockPriceHistory, mockVehicleModels } from '../data/mock'
import type { Manufacturer, ManufacturerSummary, VehicleModelSummary } from '../types'
import { detectPriceChanges } from '../utils/priceChanges'
import { uniqueValues } from '../utils/range'
import { toVehicleModelSummary } from '../utils/vehicleSummary'

const manufacturerById = new Map(mockManufacturers.map((m) => [m.id, m]))

export const mockModelSummaries: VehicleModelSummary[] = mockVehicleModels.map((model) =>
  toVehicleModelSummary(model, manufacturerById.get(model.manufacturerId) as Manufacturer),
)

export const mockPriceChanges = detectPriceChanges(mockPriceHistory, mockVehicleModels, mockManufacturers)

export const mockManufacturerSummaries: ManufacturerSummary[] = mockManufacturers.map((m) => {
  const models = mockModelSummaries.filter((s) => s.manufacturerId === m.id && s.status !== 'discontinued')
  const prices = models.map((s) => s.startingPrice).filter((p) => p !== null)
  const status = mockCollectionStatuses.find((s) => s.manufacturerId === m.id)
  return {
    ...m,
    modelCount: models.length,
    categories: uniqueValues(models.map((s) => s.category)),
    powertrains: uniqueValues(models.flatMap((s) => s.powertrains)),
    startingPrice: prices.length ? prices.reduce((min, p) => (p.amount < min.amount ? p : min)) : null,
    collection: {
      state: status?.state ?? 'disabled',
      lastAttemptAt: status?.lastAttemptAt ?? null,
      lastSuccessAt: status?.lastSuccessAt ?? null,
    },
  }
})
