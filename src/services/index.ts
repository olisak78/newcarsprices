/**
 * Service registry — the single switch between mock data and the real backend.
 * Set VITE_DATA_SOURCE=api to use HTTP implementations. Nothing else in the UI changes.
 *
 * Note: both implementations are bundled. When the backend is live, mock imports can be
 * replaced with dynamic imports or removed entirely.
 */
import { serviceConfig } from './config'
import type { ManufacturerService, MarketService, MonitoringService, VehicleService } from './contracts'
import { httpManufacturerService } from './manufacturers/httpManufacturerService'
import { mockManufacturerService } from './manufacturers/mockManufacturerService'
import { httpMarketService } from './market/httpMarketService'
import { mockMarketService } from './market/mockMarketService'
import { httpMonitoringService } from './monitoring/httpMonitoringService'
import { mockMonitoringService } from './monitoring/mockMonitoringService'
import { httpVehicleService } from './vehicles/httpVehicleService'
import { mockVehicleService } from './vehicles/mockVehicleService'

const useApi = serviceConfig.mode === 'api'

export const manufacturerService: ManufacturerService = useApi ? httpManufacturerService : mockManufacturerService
export const vehicleService: VehicleService = useApi ? httpVehicleService : mockVehicleService
export const marketService: MarketService = useApi ? httpMarketService : mockMarketService
export const monitoringService: MonitoringService = useApi ? httpMonitoringService : mockMonitoringService

export { serviceConfig } from './config'
export { ApiError, isNotFound } from './api/ApiError'
export type * from './contracts'
