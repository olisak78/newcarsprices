import type { EntityId } from './common'
import type { BodyCategory, Powertrain } from './vehicle'

export type SortDirection = 'asc' | 'desc'

export type VehicleSortField = 'price' | 'name' | 'power' | 'range' | 'firstSeen'

/** Query accepted by the vehicle list endpoint. All fields optional. */
export interface VehicleQuery {
  search?: string
  manufacturerIds?: EntityId[]
  categories?: BodyCategory[]
  powertrains?: Powertrain[]
  minPrice?: number
  maxPrice?: number
  includeDiscontinued?: boolean
  sortBy?: VehicleSortField
  sortDirection?: SortDirection
}

/** Error shape every service throws, regardless of mock or HTTP implementation. */
export interface ApiErrorShape {
  status: number
  code: string
  message: string
}
