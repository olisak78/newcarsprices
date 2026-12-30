import { mockCollectionLogs, mockCollectionStatuses, mockNotifications } from '../../data/mock'
import { mockResponse } from '../api/mockResponse'
import type { MonitoringService } from '../contracts'

export const mockMonitoringService: MonitoringService = {
  getCollectionStatuses: () => mockResponse(mockCollectionStatuses),
  getCollectionLogs: () => mockResponse(mockCollectionLogs),
  getNotifications: () => mockResponse(mockNotifications),
}
