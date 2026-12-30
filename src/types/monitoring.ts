import type { EntityId, ISODateString } from './common'
import type { ExtractionStatus } from './dataSource'

/** Overall health of a manufacturer's data collection. */
export type CollectionState =
  | 'healthy'
  | 'running'
  | 'incomplete'
  | 'failed'
  | 'needs_attention'
  | 'stale'
  | 'disabled'

export interface DataCollectionStatus {
  manufacturerId: EntityId
  adapterId: string
  state: CollectionState
  lastAttemptAt: ISODateString | null
  lastSuccessAt: ISODateString | null
  nextScheduledAt: ISODateString | null
  modelsFound: number
  openIssueCount: number
  requiresManualIntervention: boolean
}

export type ValidationIssueCode =
  | 'missing_price'
  | 'missing_model_name'
  | 'suspicious_price'
  | 'missing_specification'
  | 'duplicate_model'
  | 'structure_changed'

export type IssueSeverity = 'info' | 'warning' | 'critical'

export interface ValidationIssue {
  code: ValidationIssueCode
  severity: IssueSeverity
  message: string
  modelId?: EntityId | null
  versionId?: EntityId | null
  field?: string | null
}

export interface DataCollectionChanges {
  newModels: number
  removedModels: number
  priceChanges: number
  specificationChanges: number
}

/** One adapter run. Suspicious runs are recorded but not published. */
export interface DataCollectionLog {
  id: EntityId
  manufacturerId: EntityId
  adapterId: string
  startedAt: ISODateString
  finishedAt: ISODateString | null
  status: ExtractionStatus
  modelsExtracted: number
  versionsExtracted: number
  changes: DataCollectionChanges
  issues: ValidationIssue[]
  /** False when validation rejected the run and previous verified data was kept. */
  published: boolean
  errorMessage?: string | null
}

export type NotificationType =
  | 'site_unreachable'
  | 'extraction_failed'
  | 'incomplete_new_model'
  | 'missing_price'
  | 'structure_changed'
  | 'stale_data'

export interface Notification {
  id: EntityId
  type: NotificationType
  severity: IssueSeverity
  manufacturerId: EntityId
  modelId?: EntityId | null
  message: string
  createdAt: ISODateString
  readAt: ISODateString | null
  resolvedAt: ISODateString | null
}
