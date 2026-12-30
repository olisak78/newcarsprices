import { mockPriceHistory, mockVehicleModels } from '../../data/mock'
import { applyVehicleQuery } from '../../utils/vehicleQuery'
import { ApiError } from '../api/ApiError'
import { mockResponse } from '../api/mockResponse'
import type { VehicleService } from '../contracts'
import { mockModelSummaries } from '../mockRepository'

export const mockVehicleService: VehicleService = {
  list: (query) => mockResponse(applyVehicleQuery(mockModelSummaries, query)),
  getById: async (id) => {
    const model = mockVehicleModels.find((m) => m.id === id)
    if (!model) throw ApiError.notFound('Vehicle model')
    return mockResponse(model)
  },
  getPriceHistory: async (id) => {
    const model = mockVehicleModels.find((m) => m.id === id)
    if (!model) throw ApiError.notFound('Vehicle model')
    const versionIds = new Set(model.versions.map((v) => v.id))
    return mockResponse({ modelId: id, entries: mockPriceHistory.filter((e) => versionIds.has(e.versionId)) })
  },
}
