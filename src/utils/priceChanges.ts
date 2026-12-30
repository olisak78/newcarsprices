import type { Manufacturer, PriceChange, PriceHistoryEntry, VehicleModel } from '../types'

/** Detects consecutive price changes per version from an append-only price history. */
export function detectPriceChanges(
  history: readonly PriceHistoryEntry[],
  models: readonly VehicleModel[],
  manufacturers: readonly Manufacturer[],
): PriceChange[] {
  const versionIndex = new Map(
    models.flatMap((model) => model.versions.map((version) => [version.id, { model, version }] as const)),
  )
  const manufacturerIndex = new Map(manufacturers.map((m) => [m.id, m]))

  const byVersion = new Map<string, PriceHistoryEntry[]>()
  for (const entry of history) {
    const list = byVersion.get(entry.versionId) ?? []
    list.push(entry)
    byVersion.set(entry.versionId, list)
  }

  const changes: PriceChange[] = []
  for (const [versionId, entries] of byVersion) {
    const ref = versionIndex.get(versionId)
    const manufacturer = ref && manufacturerIndex.get(ref.model.manufacturerId)
    if (!ref || !manufacturer) continue
    const sorted = [...entries].sort((a, b) => a.effectiveFrom.localeCompare(b.effectiveFrom))
    for (let i = 1; i < sorted.length; i++) {
      const previous = sorted[i - 1]
      const current = sorted[i]
      if (previous.price.amount === current.price.amount) continue
      changes.push({
        manufacturerId: manufacturer.id,
        manufacturerName: manufacturer.name,
        modelId: ref.model.id,
        modelName: ref.model.name,
        versionId,
        versionName: ref.version.name,
        previousPrice: previous.price,
        currentPrice: current.price,
        changedAt: current.effectiveFrom,
      })
    }
  }
  return changes.sort((a, b) => b.changedAt.localeCompare(a.changedAt))
}

/** Relative change, e.g. -0.05 for a 5% reduction. */
export const priceChangeRatio = (change: Pick<PriceChange, 'previousPrice' | 'currentPrice'>) =>
  (change.currentPrice.amount - change.previousPrice.amount) / change.previousPrice.amount
