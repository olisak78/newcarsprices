/**
 * MOCK DATA — data collection monitoring.
 * Simulates adapter health so the administration UI can be developed before the backend exists.
 */
import type { DataCollectionLog, DataCollectionStatus, Notification } from '../../types'

export const mockCollectionStatuses: DataCollectionStatus[] = [
  { manufacturerId: 'mazda', adapterId: 'mazda-il', state: 'healthy', lastAttemptAt: '2026-12-30T04:00:00Z', lastSuccessAt: '2026-12-30T04:02:11Z', nextScheduledAt: '2026-12-31T04:00:00Z', modelsFound: 4, openIssueCount: 0, requiresManualIntervention: false },
  { manufacturerId: 'toyota', adapterId: 'toyota-il', state: 'incomplete', lastAttemptAt: '2026-12-30T04:05:00Z', lastSuccessAt: '2026-12-30T04:07:42Z', nextScheduledAt: '2026-12-31T04:05:00Z', modelsFound: 5, openIssueCount: 1, requiresManualIntervention: false },
  { manufacturerId: 'hyundai', adapterId: 'hyundai-il', state: 'healthy', lastAttemptAt: '2026-12-30T04:10:00Z', lastSuccessAt: '2026-12-30T04:13:05Z', nextScheduledAt: '2026-12-31T04:10:00Z', modelsFound: 4, openIssueCount: 0, requiresManualIntervention: false },
  { manufacturerId: 'kia', adapterId: 'kia-il', state: 'needs_attention', lastAttemptAt: '2026-12-30T04:15:00Z', lastSuccessAt: '2026-12-27T04:16:30Z', nextScheduledAt: '2026-12-31T04:15:00Z', modelsFound: 5, openIssueCount: 2, requiresManualIntervention: true },
  { manufacturerId: 'skoda', adapterId: 'skoda-il', state: 'healthy', lastAttemptAt: '2026-12-30T04:20:00Z', lastSuccessAt: '2026-12-30T04:21:48Z', nextScheduledAt: '2026-12-31T04:20:00Z', modelsFound: 4, openIssueCount: 0, requiresManualIntervention: false },
  { manufacturerId: 'volkswagen', adapterId: 'volkswagen-il', state: 'healthy', lastAttemptAt: '2026-12-30T04:25:00Z', lastSuccessAt: '2026-12-30T04:26:59Z', nextScheduledAt: '2026-12-31T04:25:00Z', modelsFound: 4, openIssueCount: 0, requiresManualIntervention: false },
  { manufacturerId: 'byd', adapterId: 'byd-il', state: 'failed', lastAttemptAt: '2026-12-30T04:30:00Z', lastSuccessAt: '2026-12-26T04:31:10Z', nextScheduledAt: '2026-12-30T10:30:00Z', modelsFound: 0, openIssueCount: 1, requiresManualIntervention: true },
  { manufacturerId: 'mg', adapterId: 'mg-il', state: 'stale', lastAttemptAt: '2026-12-30T04:35:00Z', lastSuccessAt: '2026-12-03T04:36:00Z', nextScheduledAt: '2026-12-31T04:35:00Z', modelsFound: 3, openIssueCount: 1, requiresManualIntervention: true },
]

const noChanges = { newModels: 0, removedModels: 0, priceChanges: 0, specificationChanges: 0 }

export const mockCollectionLogs: DataCollectionLog[] = [
  { id: 'log-1008', manufacturerId: 'byd', adapterId: 'byd-il', startedAt: '2026-12-30T04:30:00Z', finishedAt: '2026-12-30T04:30:31Z', status: 'failed', modelsExtracted: 0, versionsExtracted: 0, changes: noChanges, issues: [], published: false, errorMessage: 'HTTP 503 from source after 3 retries' },
  { id: 'log-1007', manufacturerId: 'kia', adapterId: 'kia-il', startedAt: '2026-12-30T04:15:00Z', finishedAt: '2026-12-30T04:16:12Z', status: 'partial', modelsExtracted: 5, versionsExtracted: 4, changes: noChanges, issues: [{ code: 'structure_changed', severity: 'critical', message: 'Price table selector matched 0 elements on 1 model page', modelId: 'kia-ev3' }, { code: 'suspicious_price', severity: 'warning', message: 'Extracted price 18,990 differs by more than 50% from the verified price', versionId: 'kia-ev3-earth' }], published: false },
  { id: 'log-1006', manufacturerId: 'toyota', adapterId: 'toyota-il', startedAt: '2026-12-30T04:05:00Z', finishedAt: '2026-12-30T04:07:42Z', status: 'partial', modelsExtracted: 5, versionsExtracted: 13, changes: { ...noChanges, newModels: 1 }, issues: [{ code: 'missing_price', severity: 'warning', message: 'No price published for version', modelId: 'toyota-bz4x', versionId: 'toyota-bz4x-premium' }], published: true },
  { id: 'log-1005', manufacturerId: 'mazda', adapterId: 'mazda-il', startedAt: '2026-12-30T04:00:00Z', finishedAt: '2026-12-30T04:02:11Z', status: 'success', modelsExtracted: 4, versionsExtracted: 9, changes: noChanges, issues: [], published: true },
]

export const mockNotifications: Notification[] = [
  { id: 'ntf-31', type: 'site_unreachable', severity: 'critical', manufacturerId: 'byd', message: 'Source website returned HTTP 503 on all retries.', createdAt: '2026-12-30T04:30:31Z', readAt: null, resolvedAt: null },
  { id: 'ntf-30', type: 'structure_changed', severity: 'critical', manufacturerId: 'kia', modelId: 'kia-ev3', message: 'Price table could not be located — the page structure may have changed.', createdAt: '2026-12-30T04:16:12Z', readAt: null, resolvedAt: null },
  { id: 'ntf-29', type: 'missing_price', severity: 'warning', manufacturerId: 'toyota', modelId: 'toyota-bz4x', message: 'New model detected without a published price.', createdAt: '2026-12-30T04:07:42Z', readAt: null, resolvedAt: null },
  { id: 'ntf-28', type: 'stale_data', severity: 'warning', manufacturerId: 'mg', message: 'No successful update for 27 days.', createdAt: '2026-12-30T04:36:00Z', readAt: '2026-12-30T07:10:00Z', resolvedAt: null },
]
