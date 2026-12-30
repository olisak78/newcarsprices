import { ApiError } from '../api/ApiError'
import { localResponse } from '../api/localResponse'
import type { ManufacturerService } from '../contracts'
import { localManufacturerSummaries, localModelSummaries } from '../localRepository'
import { applyVehicleQuery } from '../../utils/vehicleQuery'

const findBySlug = (slug: string) => localManufacturerSummaries.find((m) => m.slug === slug)

export const localManufacturerService: ManufacturerService = {
  list: () => localResponse(localManufacturerSummaries.filter((m) => m.isActive)),
  getBySlug: async (slug) => {
    const found = findBySlug(slug)
    if (!found) throw ApiError.notFound('Manufacturer')
    return localResponse(found)
  },
  listModels: async (slug) => {
    const found = findBySlug(slug)
    if (!found) throw ApiError.notFound('Manufacturer')
    return localResponse(applyVehicleQuery(localModelSummaries, { manufacturerIds: [found.id], sortBy: 'price' }))
  },
}
