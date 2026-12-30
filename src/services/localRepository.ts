/**
 * Derived views over the local catalogue (collected real data + mock data), computed the way the
 * backend is expected to compute them. Used exclusively by the local service implementations.
 */
import {
  catalogCollectionStatuses,
  catalogManufacturers,
  catalogPriceHistory,
  catalogVehicleModels,
  collectedManufacturerIds,
} from '../data/catalog'
import type { Manufacturer, ManufacturerSummary, VehicleModelSummary } from '../types'
import { detectPriceChanges } from '../utils/priceChanges'
import { uniqueValues } from '../utils/range'
import { toVehicleModelSummary } from '../utils/vehicleSummary'

const manufacturerById = new Map(catalogManufacturers.map((m) => [m.id, m]))

export const localModelSummaries: VehicleModelSummary[] = catalogVehicleModels.map((model) =>
  toVehicleModelSummary(model, manufacturerById.get(model.manufacturerId) as Manufacturer),
)

export const localPriceChanges = detectPriceChanges(catalogPriceHistory, catalogVehicleModels, catalogManufacturers)

export const localManufacturerSummaries: ManufacturerSummary[] = catalogManufacturers.map((m) => {
  const models = localModelSummaries.filter((s) => s.manufacturerId === m.id && s.status !== 'discontinued')
  const prices = models.map((s) => s.startingPrice).filter((p) => p !== null)
  const status = catalogCollectionStatuses.find((s) => s.manufacturerId === m.id)
  return {
    ...m,
    modelCount: models.length,
    categories: uniqueValues(models.flatMap((s) => (s.category ? [s.category] : []))),
    powertrains: uniqueValues(models.flatMap((s) => s.powertrains)),
    startingPrice: prices.length ? prices.reduce((min, p) => (p.amount < min.amount ? p : min)) : null,
    collection: {
      state: status?.state ?? 'disabled',
      lastAttemptAt: status?.lastAttemptAt ?? null,
      lastSuccessAt: status?.lastSuccessAt ?? null,
    },
    dataOrigin: collectedManufacturerIds.has(m.id) ? 'automatic' : 'mock',
  }
})
