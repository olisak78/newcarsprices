import {
  BODY_CATEGORIES,
  POWERTRAINS,
  type CountBy,
  type MarketTotals,
  type PriceChange,
  type VehicleModelSummary,
} from '../types'
import { hasPowertrainGroup } from './powertrain'

export function computeMarketTotals(
  summaries: readonly VehicleModelSummary[],
  manufacturerCount: number,
): MarketTotals {
  return {
    manufacturers: manufacturerCount,
    models: summaries.length,
    versions: summaries.reduce((sum, s) => sum + s.versionCount, 0),
    electricModels: summaries.filter((s) => hasPowertrainGroup(s.powertrains, 'electric')).length,
    hybridModels: summaries.filter((s) => hasPowertrainGroup(s.powertrains, 'hybrid')).length,
    combustionModels: summaries.filter((s) => hasPowertrainGroup(s.powertrains, 'combustion')).length,
  }
}

/** Counts per key, ordered by count descending, omitting zero counts. */
function countBy<K extends string>(keys: readonly K[], matches: (key: K) => number): CountBy<K>[] {
  return keys
    .map((key) => ({ key, count: matches(key) }))
    .filter((c) => c.count > 0)
    .sort((a, b) => b.count - a.count)
}

export const countModelsByPowertrain = (summaries: readonly VehicleModelSummary[]) =>
  countBy(POWERTRAINS, (p) => summaries.filter((s) => s.powertrains.includes(p)).length)

export const countModelsByCategory = (summaries: readonly VehicleModelSummary[]) =>
  countBy(BODY_CATEGORIES, (c) => summaries.filter((s) => s.category === c).length)

export const mostRecentModels = (summaries: readonly VehicleModelSummary[], limit: number) =>
  [...summaries].sort((a, b) => b.firstSeenAt.localeCompare(a.firstSeenAt)).slice(0, limit)

export const mostRecentPriceChanges = (changes: readonly PriceChange[], limit: number) =>
  [...changes].sort((a, b) => b.changedAt.localeCompare(a.changedAt)).slice(0, limit)
