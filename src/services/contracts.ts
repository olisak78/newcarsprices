/**
 * Service contracts. Both the mock and HTTP implementations satisfy these interfaces,
 * so components and hooks depend only on the contract — never on where data comes from.
 */
import type {
  DataCollectionLog,
  DataCollectionStatus,
  ManufacturerSummary,
  MarketSummary,
  Notification,
  VehicleModel,
  VehicleModelSummary,
  VehiclePriceHistory,
  VehicleQuery,
} from '../types'

export interface ManufacturerService {
  list(): Promise<ManufacturerSummary[]>
  /** Rejects with ApiError(404) when not found. */
  getBySlug(slug: string): Promise<ManufacturerSummary>
  listModels(slug: string): Promise<VehicleModelSummary[]>
}

export interface VehicleService {
  list(query?: VehicleQuery): Promise<VehicleModelSummary[]>
  /** Rejects with ApiError(404) when not found. */
  getById(id: string): Promise<VehicleModel>
  getPriceHistory(id: string): Promise<VehiclePriceHistory>
}

export interface MarketService {
  getSummary(): Promise<MarketSummary>
}

export interface MonitoringService {
  getCollectionStatuses(): Promise<DataCollectionStatus[]>
  getCollectionLogs(): Promise<DataCollectionLog[]>
  getNotifications(): Promise<Notification[]>
}
