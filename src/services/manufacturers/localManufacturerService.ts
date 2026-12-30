import { ApiError } from '../api/ApiError'
import { mockResponse } from '../api/mockResponse'
import type { ManufacturerService } from '../contracts'
import { mockManufacturerSummaries, mockModelSummaries } from '../mockRepository'
import { applyVehicleQuery } from '../../utils/vehicleQuery'

const findBySlug = (slug: string) => mockManufacturerSummaries.find((m) => m.slug === slug)

export const mockManufacturerService: ManufacturerService = {
  list: () => mockResponse(mockManufacturerSummaries.filter((m) => m.isActive)),
  getBySlug: async (slug) => {
    const found = findBySlug(slug)
    if (!found) throw ApiError.notFound('Manufacturer')
    return mockResponse(found)
  },
  listModels: async (slug) => {
    const found = findBySlug(slug)
    if (!found) throw ApiError.notFound('Manufacturer')
    return mockResponse(applyVehicleQuery(mockModelSummaries, { manufacturerIds: [found.id], sortBy: 'price' }))
  },
}
