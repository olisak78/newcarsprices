/**
 * Local catalogue served by the local (bundled) services until the backend exists.
 *
 * Manufacturers are rolled over to real data one at a time: when a collected snapshot exists for a
 * manufacturer, its real models, price history and collection status replace that manufacturer's
 * mock data. Everything else stays mock.
 */
import type { DataCollectionLog, DataCollectionStatus, Notification, NotificationType, ValidationIssue } from '../types'
import { collectedSnapshots } from './collected'
import {
  mockCollectionLogs,
  mockCollectionStatuses,
  mockManufacturers,
  mockNotifications,
  mockPriceHistory,
  mockVehicleModels,
} from './mock'

const collectedIds = new Set(collectedSnapshots.map((s) => s.manufacturerId))
const isMockManufacturer = (manufacturerId: string) => !collectedIds.has(manufacturerId)

const mockModels = mockVehicleModels.filter((m) => isMockManufacturer(m.manufacturerId))
const mockModelIds = new Set(mockModels.map((m) => m.id))

/** Manufacturer entities stay as configured; only their catalogue data switches to collected. */
export const catalogManufacturers = mockManufacturers

export const catalogVehicleModels = [...mockModels, ...collectedSnapshots.flatMap((s) => s.models)]

export const catalogPriceHistory = [
  ...mockPriceHistory.filter((e) => mockModelIds.has(e.modelId)),
  ...collectedSnapshots.flatMap((s) => s.priceHistory),
]

/** Models present in a manufacturer's first collection run: already on sale, not newly introduced. */
export const catalogBaselineModelIds = new Set(
  collectedSnapshots.flatMap((s) => s.models.filter((m) => m.firstSeenAt === s.baselineCollectedAt).map((m) => m.id)),
)

export const catalogCollectionStatuses: DataCollectionStatus[] = [
  ...mockCollectionStatuses.filter((s) => isMockManufacturer(s.manufacturerId)),
  ...collectedSnapshots.map((s) => s.status),
]

export const catalogCollectionLogs: DataCollectionLog[] = [
  ...collectedSnapshots.map((s) => s.lastRun),
  ...mockCollectionLogs.filter((l) => isMockManufacturer(l.manufacturerId)),
].sort((a, b) => b.startedAt.localeCompare(a.startedAt))

const NOTIFICATION_TYPE: Record<ValidationIssue['code'], NotificationType> = {
  missing_price: 'missing_price',
  missing_model_name: 'extraction_failed',
  suspicious_price: 'extraction_failed',
  missing_specification: 'incomplete_new_model',
  duplicate_model: 'extraction_failed',
  structure_changed: 'structure_changed',
}

/** Notifications derived from the latest real run (warnings and above). */
function notificationsFromRun(log: DataCollectionLog): Notification[] {
  const created = log.finishedAt ?? log.startedAt
  if (log.status === 'failed') {
    return [{ id: `${log.id}-failed`, type: 'site_unreachable', severity: 'critical', manufacturerId: log.manufacturerId, message: log.errorMessage ?? 'Collection run failed.', createdAt: created, readAt: null, resolvedAt: null }]
  }
  return log.issues
    .filter((i) => i.severity !== 'info')
    .map((issue, index) => ({
      id: `${log.id}-${index}`,
      type: NOTIFICATION_TYPE[issue.code],
      severity: issue.severity,
      manufacturerId: log.manufacturerId,
      modelId: issue.modelId ?? null,
      message: issue.message,
      createdAt: created,
      readAt: null,
      resolvedAt: null,
    }))
}

export const catalogNotifications: Notification[] = [
  ...collectedSnapshots.flatMap((s) => notificationsFromRun(s.lastRun)),
  ...mockNotifications.filter((n) => isMockManufacturer(n.manufacturerId)),
]

export const collectedManufacturerIds = collectedIds
