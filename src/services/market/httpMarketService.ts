import type { MarketSummary } from '../../types'
import { endpoints } from '../api/endpoints'
import { httpClient } from '../api/httpClient'
import type { MarketService } from '../contracts'

export const httpMarketService: MarketService = {
  getSummary: () => httpClient.get<MarketSummary>(endpoints.marketSummary()),
}
