import type { LocalizedText } from '../../src/types'

/**
 * A model as read from a manufacturer's listing page, already normalized
 * (ILS whole shekels, absolute URLs) but not yet merged with previously collected data.
 */
export interface ExtractedListingModel {
  /** The manufacturer's own model identifier, used as a stable key across runs. */
  externalId: string
  name: string | null
  officialUrl: string | null
  imageUrl: string | null
  startingPrice: number | null
  licensingFee: number | null
  priceConditions: LocalizedText | null
}

export interface AdapterResult {
  sourceUrl: string
  /** Every card found, including duplicates; the pipeline deduplicates and validates. */
  models: ExtractedListingModel[]
}

export interface AdapterContext {
  fetchHtml(url: string): Promise<string>
}

/** One adapter per manufacturer. Adapters only extract; validation and publishing are shared. */
export interface ManufacturerAdapter {
  adapterId: string
  manufacturerId: string
  listingUrl: string
  collect(context: AdapterContext): Promise<AdapterResult>
}
