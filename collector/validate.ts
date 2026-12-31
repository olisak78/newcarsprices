import type { CollectedManufacturerSnapshot, ValidationIssue } from '../src/types'
import type { ExtractedListingModel } from './adapters/types'
import { versionIdsFor } from './ids'
import { checkPrice } from './priceChecks'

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

function validateTrims(model: ExtractedListingModel, modelId: string, previous: CollectedManufacturerSnapshot | null): ValidationIssue[] {
  const issues: ValidationIssue[] = []
  const previousVersions = new Map(previous?.models.find((m) => m.id === modelId)?.versions.map((v) => [v.id, v]))
  const ids = versionIdsFor(modelId, model.trims)
  const knownPrices: number[] = []

  model.trims.forEach((trim, i) => {
    const versionId = ids[i]
    const label = `"${model.name} ${trim.name ?? '(unnamed trim)'}"`
    if (!trim.name) {
      issues.push({ code: 'missing_model_name', severity: 'warning', message: `A trim of "${model.name}" has no name.`, modelId, versionId })
    }
    if (trim.price === null) {
      issues.push({ code: 'missing_price', severity: 'warning', message: `No price found for ${label}.`, modelId, versionId, field: 'price' })
      return
    }
    knownPrices.push(trim.price)
    issues.push(
      ...checkPrice({
        label,
        price: trim.price,
        previousPrice: previousVersions.get(versionId)?.price?.listPrice.amount,
        licensingFee: trim.licensingFee,
        publishedTotal: trim.publishedTotalPrice,
        modelId,
        versionId,
      }),
    )
    if (trim.licensingFee === null) {
      issues.push({ code: 'missing_specification', severity: 'info', message: `No licensing fee found for ${label}.`, modelId, versionId, field: 'licensingFee' })
    }
  })

  // The advertised "starting from" should be the cheapest trim; a mismatch means one of them was misread.
  const cheapest = knownPrices.length ? Math.min(...knownPrices) : null
  if (model.startingPrice !== null && cheapest !== null && model.startingPrice !== cheapest) {
    issues.push({
      code: 'suspicious_price',
      severity: 'warning',
      message: `"${model.name}" is advertised from ₪${model.startingPrice} but its cheapest trim is ₪${cheapest}.`,
      modelId,
      field: 'startingPrice',
    })
  }
  return issues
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
    if (!model.imageUrl) {
      issues.push({ code: 'missing_specification', severity: 'info', message: `No image found for "${model.name}".`, modelId, field: 'image' })
    }
    issues.push(...validateTrims(model, modelId, previous))

    if (model.startingPrice === null) {
      // A model whose trims are all priced is still fine without a headline price.
      if (!model.trims.some((t) => t.price !== null)) {
        issues.push({ code: 'missing_price', severity: 'warning', message: `No price found for "${model.name}".`, modelId, field: 'startingPrice' })
      }
      continue
    }
    issues.push(
      ...checkPrice({
        label: `"${model.name}"`,
        price: model.startingPrice,
        previousPrice: previous?.models.find((m) => m.id === modelId)?.listedStartingPrice?.listPrice.amount,
        licensingFee: model.licensingFee,
        publishedTotal: model.publishedTotalPrice,
        modelId,
      }),
    )
    if (model.trims.length === 0 && model.licensingFee === null) {
      issues.push({ code: 'missing_specification', severity: 'info', message: `No licensing fee found for "${model.name}".`, modelId, field: 'licensingFee' })
    }
  }
  return issues
}
