import { catalogPriceHistory, catalogVehicleModels } from '../../data/catalog'
import { applyVehicleQuery } from '../../utils/vehicleQuery'
import { ApiError } from '../api/ApiError'
import { localResponse } from '../api/localResponse'
import type { VehicleService } from '../contracts'
import { localModelSummaries } from '../localRepository'

export const localVehicleService: VehicleService = {
  list: (query) => localResponse(applyVehicleQuery(localModelSummaries, query)),
  getById: async (id) => {
    const model = catalogVehicleModels.find((m) => m.id === id)
    if (!model) throw ApiError.notFound('Vehicle model')
    return localResponse(model)
  },
  getPriceHistory: async (id) => {
    if (!catalogVehicleModels.some((m) => m.id === id)) throw ApiError.notFound('Vehicle model')
    return localResponse({ modelId: id, entries: catalogPriceHistory.filter((e) => e.modelId === id) })
  },
}
