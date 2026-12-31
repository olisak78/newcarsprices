import type { CollectedManufacturerSnapshot, ValidationIssue } from '../src/types'
import type { ExtractedListingModel } from './adapters/types'

/** Plausible range for a new passenger car list price in Israel, in ILS. */
const PRICE_RANGE = { min: 40_000, max: 3_000_000 }
/** A price moving more than this between runs is held for manual review. */
const MAX_PRICE_CHANGE_RATIO = 0.35
/** Losing more than this share of models in one run suggests a structure change, not real removals. */
const MAX_MODEL_DROP_RATIO = 0.5

export interface DedupeResult {
  models: ExtractedListingModel[]
  issues: ValidationIssue[]
}

const sameData = (a: ExtractedListingModel, b: ExtractedListingModel) => JSON.stringify(a) === JSON.stringify(b)

/** Collapses identical duplicates silently (pages often render cards twice); flags conflicting ones. */
export function dedupe(models: ExtractedListingModel[]): DedupeResult {
  const byId = new Map<string, ExtractedListingModel>()
  const issues: ValidationIssue[] = []
  for (const model of models) {
    const existing = byId.get(model.externalId)
    if (!existing) byId.set(model.externalId, model)
    else if (!sameData(existing, model)) {
      issues.push({
        code: 'duplicate_model',
        severity: 'warning',
        message: `Model ${model.externalId} appears more than once with different data; the first occurrence was kept.`,
      })
    }
  }
  return { models: [...byId.values()], issues }
}

export function validate(
  models: ExtractedListingModel[],
  previous: CollectedManufacturerSnapshot | null,
  modelIdOf: (externalId: string) => string,
): ValidationIssue[] {
  const issues: ValidationIssue[] = []

  if (models.length === 0) {
    issues.push({ code: 'structure_changed', severity: 'critical', message: 'No model cards were found on the listing page.' })
    return issues
  }

  const previousActive = previous?.models.filter((m) => m.status === 'active') ?? []
  if (previousActive.length > 0 && models.length < previousActive.length * (1 - MAX_MODEL_DROP_RATIO)) {
    issues.push({
      code: 'structure_changed',
      severity: 'critical',
      message: `Only ${models.length} models found, previously ${previousActive.length}. The page structure may have changed.`,
    })
  }

  for (const model of models) {
    const modelId = modelIdOf(model.externalId)
    if (!model.name) {
      issues.push({ code: 'missing_model_name', severity: 'critical', message: 'A model card has no name.', modelId })
    }
    if (model.externalId.startsWith('name:')) {
      issues.push({ code: 'structure_changed', severity: 'warning', message: `No model link found for "${model.name}".`, modelId })
    }
    if (model.startingPrice === null) {
      issues.push({ code: 'missing_price', severity: 'warning', message: `No price found for "${model.name}".`, modelId, field: 'startingPrice' })
      continue
    }
    if (model.startingPrice < PRICE_RANGE.min || model.startingPrice > PRICE_RANGE.max) {
      issues.push({
        code: 'suspicious_price',
        severity: 'critical',
        message: `Price ₪${model.startingPrice} for "${model.name}" is outside the plausible range.`,
        modelId,
        field: 'startingPrice',
      })
    }
    const previousPrice = previous?.models.find((m) => m.id === modelId)?.listedStartingPrice?.listPrice.amount
    if (previousPrice && Math.abs(model.startingPrice - previousPrice) / previousPrice > MAX_PRICE_CHANGE_RATIO) {
      issues.push({
        code: 'suspicious_price',
        severity: 'critical',
        message: `Price for "${model.name}" changed from ₪${previousPrice} to ₪${model.startingPrice}; held for manual review.`,
        modelId,
        field: 'startingPrice',
      })
    }
    if (model.publishedTotalPrice !== null && model.licensingFee !== null && model.publishedTotalPrice !== model.startingPrice + model.licensingFee) {
      issues.push({
        code: 'suspicious_price',
        severity: 'critical',
        message: `Published total ₪${model.publishedTotalPrice} for "${model.name}" ≠ price ₪${model.startingPrice} + fee ₪${model.licensingFee}; parsing may be wrong.`,
        modelId,
        field: 'startingPrice',
      })
    }
    if (model.licensingFee === null) {
      issues.push({ code: 'missing_specification', severity: 'info', message: `No licensing fee found for "${model.name}".`, modelId, field: 'licensingFee' })
    }
    if (!model.imageUrl) {
      issues.push({ code: 'missing_specification', severity: 'info', message: `No image found for "${model.name}".`, modelId, field: 'image' })
    }
  }
  return issues
}
