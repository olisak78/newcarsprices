import { catalogBaselineModelIds, catalogManufacturers } from '../../data/catalog'
import {
  computeMarketTotals,
  countModelsByCategory,
  countModelsByPowertrain,
  mostRecentModels,
  mostRecentPriceChanges,
} from '../../utils/marketStats'
import { localResponse } from '../api/localResponse'
import type { MarketService } from '../contracts'
import { localModelSummaries, localPriceChanges } from '../localRepository'

export const localMarketService: MarketService = {
  getSummary: () => {
    const active = localModelSummaries.filter((s) => s.status !== 'discontinued')
    return localResponse({
      totals: computeMarketTotals(active, catalogManufacturers.filter((m) => m.isActive).length),
      modelsByPowertrain: countModelsByPowertrain(active),
      modelsByCategory: countModelsByCategory(active),
      // Models from a manufacturer's first collection run were already on sale; they are not "new".
      recentModels: mostRecentModels(active.filter((s) => !catalogBaselineModelIds.has(s.id)), 6),
      recentPriceChanges: mostRecentPriceChanges(localPriceChanges, 8),
      generatedAt: new Date().toISOString(),
    })
  },
}
