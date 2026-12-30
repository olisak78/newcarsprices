import type { EntityId, ISODateString } from './common'

/**
 * How a piece of information entered the system.
 * - automatic: produced by a manufacturer adapter (scraper / JSON endpoint / catalogue parser)
 * - manual: entered or corrected by an administrator
 * - mock: placeholder data used during frontend development — never real-world information
 */
export type DataOrigin = 'automatic' | 'manual' | 'mock'

export type ExtractionStatus = 'success' | 'partial' | 'failed' | 'pending' | 'not_attempted'

export type DataSourceKind =
  | 'official_website'
  | 'json_endpoint'
  | 'price_list_document'
  | 'structured_metadata'
  | 'press_release'
  | 'manual_entry'

/** A place information is collected from. One manufacturer usually has several. */
export interface DataSource {
  id: EntityId
  manufacturerId: EntityId
  kind: DataSourceKind
  url: string
  description?: string
}

/**
 * Freshness and origin metadata. Attached to every entity that is collected
 * or edited, so the UI can always show where a value came from and how old it is.
 */
export interface DataProvenance {
  origin: DataOrigin
  sourceId: EntityId | null
  sourceUrl: string | null
  extractionStatus: ExtractionStatus
  lastExtractedAt: ISODateString | null
  lastVerifiedAt: ISODateString | null
  /** Administrator who verified or entered the data (manual origin only). */
  verifiedBy?: string | null
  notes?: string
}
