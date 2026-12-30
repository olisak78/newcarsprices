import { mockManufacturers } from '../../data/mock'
import {
  computeMarketTotals,
  countModelsByCategory,
  countModelsByPowertrain,
  mostRecentModels,
  mostRecentPriceChanges,
} from '../../utils/marketStats'
import { mockResponse } from '../api/mockResponse'
import type { MarketService } from '../contracts'
import { mockModelSummaries, mockPriceChanges } from '../mockRepository'

export const mockMarketService: MarketService = {
  getSummary: () => {
    const active = mockModelSummaries.filter((s) => s.status !== 'discontinued')
    return mockResponse({
      totals: computeMarketTotals(active, mockManufacturers.filter((m) => m.isActive).length),
      modelsByPowertrain: countModelsByPowertrain(active),
      modelsByCategory: countModelsByCategory(active),
      recentModels: mostRecentModels(active, 6),
      recentPriceChanges: mostRecentPriceChanges(mockPriceChanges, 8),
      generatedAt: new Date().toISOString(),
      isMockData: true,
    })
  },
}
