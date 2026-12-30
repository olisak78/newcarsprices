import type { Manufacturer, PriceChange, PriceHistoryEntry, VehicleModel } from '../types'

/** Groups entries per version, or per model when the source only publishes a model-level price. */
const seriesKey = (e: PriceHistoryEntry) => e.versionId ?? `model:${e.modelId}`

/** Detects consecutive price changes per price series from an append-only price history. */
export function detectPriceChanges(
  history: readonly PriceHistoryEntry[],
  models: readonly VehicleModel[],
  manufacturers: readonly Manufacturer[],
): PriceChange[] {
  const modelIndex = new Map(models.map((m) => [m.id, m]))
  const manufacturerIndex = new Map(manufacturers.map((m) => [m.id, m]))

  const bySeries = new Map<string, PriceHistoryEntry[]>()
  for (const entry of history) {
    const key = seriesKey(entry)
    bySeries.set(key, [...(bySeries.get(key) ?? []), entry])
  }

  const changes: PriceChange[] = []
  for (const entries of bySeries.values()) {
    const { modelId, versionId } = entries[0]
    const model = modelIndex.get(modelId)
    const manufacturer = model && manufacturerIndex.get(model.manufacturerId)
    if (!model || !manufacturer) continue
    const version = versionId ? model.versions.find((v) => v.id === versionId) : undefined
    const sorted = [...entries].sort((a, b) => a.effectiveFrom.localeCompare(b.effectiveFrom))
    for (let i = 1; i < sorted.length; i++) {
      const previous = sorted[i - 1]
      const current = sorted[i]
      if (previous.price.amount === current.price.amount) continue
      changes.push({
        manufacturerId: manufacturer.id,
        manufacturerName: manufacturer.name,
        modelId: model.id,
        modelName: model.name,
        versionId,
        versionName: version?.name ?? null,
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
