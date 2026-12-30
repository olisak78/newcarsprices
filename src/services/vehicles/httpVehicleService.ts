import type { VehicleModel, VehicleModelSummary, VehiclePriceHistory } from '../../types'
import { endpoints } from '../api/endpoints'
import { httpClient } from '../api/httpClient'
import type { VehicleService } from '../contracts'

export const httpVehicleService: VehicleService = {
  list: (query = {}) =>
    httpClient.get<VehicleModelSummary[]>(endpoints.vehicles(), {
      search: query.search,
      manufacturer: query.manufacturerIds,
      category: query.categories,
      powertrain: query.powertrains,
      minPrice: query.minPrice,
      maxPrice: query.maxPrice,
      includeDiscontinued: query.includeDiscontinued,
      sortBy: query.sortBy,
      sortDirection: query.sortDirection,
    }),
  getById: (id) => httpClient.get<VehicleModel>(endpoints.vehicle(id)),
  getPriceHistory: (id) => httpClient.get<VehiclePriceHistory>(endpoints.vehiclePriceHistory(id)),
}
