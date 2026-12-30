import { catalogCollectionLogs, catalogCollectionStatuses, catalogNotifications } from '../../data/catalog'
import { localResponse } from '../api/localResponse'
import type { MonitoringService } from '../contracts'

export const localMonitoringService: MonitoringService = {
  getCollectionStatuses: () => localResponse(catalogCollectionStatuses),
  getCollectionLogs: () => localResponse(catalogCollectionLogs),
  getNotifications: () => localResponse(catalogNotifications),
}
