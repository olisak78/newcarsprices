import type { DataCollectionLog, DataCollectionStatus, Notification } from '../../types'
import { endpoints } from '../api/endpoints'
import { httpClient } from '../api/httpClient'
import type { MonitoringService } from '../contracts'

export const httpMonitoringService: MonitoringService = {
  getCollectionStatuses: () => httpClient.get<DataCollectionStatus[]>(endpoints.collectionStatus()),
  getCollectionLogs: () => httpClient.get<DataCollectionLog[]>(endpoints.collectionLogs()),
  getNotifications: () => httpClient.get<Notification[]>(endpoints.notifications()),
}
