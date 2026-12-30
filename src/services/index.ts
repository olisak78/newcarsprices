/**
 * Service registry — the single switch between bundled local data and the real backend.
 * Set VITE_DATA_SOURCE=api to use HTTP implementations. Nothing else in the UI changes.
 *
 * Note: both implementations are bundled. When the backend is live, the local services can be
 * replaced with dynamic imports or removed entirely.
 */
import { serviceConfig } from './config'
import type { ManufacturerService, MarketService, MonitoringService, VehicleService } from './contracts'
import { httpManufacturerService } from './manufacturers/httpManufacturerService'
import { localManufacturerService } from './manufacturers/localManufacturerService'
import { httpMarketService } from './market/httpMarketService'
import { localMarketService } from './market/localMarketService'
import { httpMonitoringService } from './monitoring/httpMonitoringService'
import { localMonitoringService } from './monitoring/localMonitoringService'
import { httpVehicleService } from './vehicles/httpVehicleService'
import { localVehicleService } from './vehicles/localVehicleService'

const useApi = serviceConfig.mode === 'api'

export const manufacturerService: ManufacturerService = useApi ? httpManufacturerService : localManufacturerService
export const vehicleService: VehicleService = useApi ? httpVehicleService : localVehicleService
export const marketService: MarketService = useApi ? httpMarketService : localMarketService
export const monitoringService: MonitoringService = useApi ? httpMonitoringService : localMonitoringService

export { serviceConfig } from './config'
export { ApiError, isNotFound } from './api/ApiError'
export type * from './contracts'
