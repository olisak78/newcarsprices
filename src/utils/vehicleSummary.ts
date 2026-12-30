import type { Manufacturer, Money, VehicleModel, VehicleModelSummary, VehicleVersion } from '../types'
import { rangeOf, uniqueValues } from './range'

export function getStartingPrice(versions: readonly VehicleVersion[]): Money | null {
  const prices = versions.filter((v) => v.isAvailable && v.price).map((v) => v.price!.listPrice)
  if (prices.length === 0) return null
  return prices.reduce((min, p) => (p.amount < min.amount ? p : min))
}

const firstKnown = <T>(values: ReadonlyArray<T | null | undefined>): T | null =>
  values.find((v): v is T => v !== null && v !== undefined) ?? null

/** Derives the lightweight list representation of a model. Mirrors what the backend should return. */
export function toVehicleModelSummary(model: VehicleModel, manufacturer: Manufacturer): VehicleModelSummary {
  const specs = model.versions.map((v) => v.specifications)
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
    powertrains: uniqueValues(model.versions.map((v) => v.powertrain)),
    startingPrice: getStartingPrice(model.versions),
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
