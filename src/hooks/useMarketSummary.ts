import { marketService } from '../services'
import { useAsync } from './useAsync'

export const useMarketSummary = () => useAsync(marketService.getSummary)
