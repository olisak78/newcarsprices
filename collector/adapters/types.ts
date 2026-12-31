import type { LocalizedText, Powertrain, ValidationIssue } from '../../src/types'

/** One trim level (רמת גימור) as published, normalized to whole shekels. */
export interface ExtractedTrim {
  name: string | null
  /** Source configuration code, when published; used only as a stable identifier. */
  code: string | null
  price: number | null
  licensingFee: number | null
  publishedTotalPrice: number | null
}

/**
 * A model as read from a manufacturer's listing page, already normalized
 * (ILS whole shekels, absolute URLs) but not yet merged with previously collected data.
 */
export interface ExtractedListingModel {
  /** The manufacturer's own model identifier, used as a stable key across runs. */
  externalId: string
  /** URL-friendly identifier from the source, when it has one (e.g. the path segment of the model page). */
  slug: string | null
  name: string | null
  officialUrl: string | null
  imageUrl: string | null
  startingPrice: number | null
  licensingFee: number | null
  /** Total as published by the source (price + fees), used only to cross-check parsing. */
  publishedTotalPrice: number | null
  /** Powertrains the listing explicitly shows for the model; empty when the source does not say. */
  listedPowertrains: Powertrain[]
  priceConditions: LocalizedText | null
  /** Trim levels, when the source lists them; empty otherwise. */
  trims: ExtractedTrim[]
}

export interface AdapterResult {
  sourceUrl: string
  /** Every card found, including duplicates; the pipeline deduplicates and validates. */
  models: ExtractedListingModel[]
  /** Source-specific findings, e.g. an unrecognized label. Merged with shared validation. */
  issues: ValidationIssue[]
}

export interface AdapterContext {
  fetchHtml(url: string, options?: { method?: 'GET' | 'POST'; body?: string }): Promise<string>
}

/** One adapter per manufacturer. Adapters only extract; validation and publishing are shared. */
export interface ManufacturerAdapter {
  adapterId: string
  manufacturerId: string
  listingUrl: string
  collect(context: AdapterContext): Promise<AdapterResult>
}
