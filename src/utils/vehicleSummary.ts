import type { Manufacturer, VehicleModel, VehicleModelSummary, VehiclePrice } from '../types'
import { rangeOf, uniqueValues } from './range'

/** Cheapest available trim price; falls back to the advertised listing price when no trims are known. */
export function getStartingPrice(model: Pick<VehicleModel, 'versions' | 'listedStartingPrice'>): VehiclePrice | null {
  const trimPrices = model.versions.filter((v) => v.isAvailable).flatMap((v) => (v.price ? [v.price] : []))
  if (trimPrices.length === 0) return model.listedStartingPrice
  return trimPrices.reduce((min, p) => (p.listPrice.amount < min.listPrice.amount ? p : min))
}

const firstKnown = <T>(values: ReadonlyArray<T | null | undefined>): T | null =>
  values.find((v): v is T => v !== null && v !== undefined) ?? null

/** Derives the lightweight list representation of a model. Mirrors what the backend should return. */
export function toVehicleModelSummary(model: VehicleModel, manufacturer: Manufacturer): VehicleModelSummary {
  const specs = model.versions.map((v) => v.specifications)
  const startingPrice = getStartingPrice(model)
  return {
    id: model.id,
    slug: model.slug,
    manufacturerId: manufacturer.id,
    manufacturerName: manufacturer.name,
    manufacturerSlug: manufacturer.slug,
    name: model.name,
    modelYear: model.modelYear,
    category: model.category,
    status: model.status,
    powertrains: model.versions.length
      ? uniqueValues(model.versions.map((v) => v.powertrain))
      : model.listedPowertrains,
    startingPrice: startingPrice?.listPrice ?? null,
    startingPriceAdditionalCosts: startingPrice?.additionalCosts ?? [],
    startingPriceConditions: startingPrice?.conditions ?? null,
    startingPriceTotal: startingPrice?.additionalCosts.length
      ? {
          amount: startingPrice.listPrice.amount + startingPrice.additionalCosts.reduce((sum, c) => sum + c.amount.amount, 0),
          currency: startingPrice.listPrice.currency,
        }
      : null,
    officialUrl: model.officialUrl,
    versionCount: model.versions.length,
    image: model.images[0] ?? null,
    keySpecs: {
      powerHp: rangeOf(specs.map((s) => s.engine.powerHp)),
      electricRangeKm: rangeOf(specs.map((s) => s.electric?.rangeKm)),
      acceleration0to100S: rangeOf(specs.map((s) => s.performance.acceleration0to100S)),
      seats: firstKnown(specs.map((s) => s.capacity.seats)),
      trunkCapacityL: firstKnown(specs.map((s) => s.dimensions.trunkCapacityL)),
    },
    firstSeenAt: model.firstSeenAt,
    updatedAt: model.updatedAt,
    origin: model.provenance.origin,
  }
}
