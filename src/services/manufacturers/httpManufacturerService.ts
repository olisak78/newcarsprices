import type { ManufacturerSummary, VehicleModelSummary } from '../../types'
import { endpoints } from '../api/endpoints'
import { httpClient } from '../api/httpClient'
import type { ManufacturerService } from '../contracts'

export const httpManufacturerService: ManufacturerService = {
  list: () => httpClient.get<ManufacturerSummary[]>(endpoints.manufacturers()),
  getBySlug: (slug) => httpClient.get<ManufacturerSummary>(endpoints.manufacturer(slug)),
  listModels: (slug) => httpClient.get<VehicleModelSummary[]>(endpoints.manufacturerModels(slug)),
}
