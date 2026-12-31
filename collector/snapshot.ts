import type {
  CollectedManufacturerSnapshot,
  DataCollectionChanges,
  DataCollectionLog,
  DataCollectionStatus,
  ExtractionStatus,
  ISODateString,
  PriceHistoryEntry,
  ValidationIssue,
  VehicleModel,
  VehiclePrice,
} from '../src/types'
import type { ExtractedListingModel, ManufacturerAdapter } from './adapters/types'
import { slugify } from './normalize'

const LICENSING_FEE_LABEL = { en: 'Licensing fee (incl. VAT)', he: 'אגרת רישוי (כולל מע"מ)' }
const NEXT_RUN_INTERVAL_MS = 24 * 60 * 60 * 1000

export const modelIdFor = (adapter: ManufacturerAdapter, externalId: string) =>
  `${adapter.manufacturerId}-${externalId.startsWith('name:') ? slugify(externalId.slice(5)) : externalId}`

function provenance(sourceUrl: string, now: ISODateString, status: ExtractionStatus) {
  return {
    origin: 'automatic' as const,
    sourceId: null,
    sourceUrl,
    extractionStatus: status,
    lastExtractedAt: now,
    lastVerifiedAt: null,
    verifiedBy: null,
  }
}

function buildPrice(model: ExtractedListingModel, previous: VehicleModel | undefined, sourceUrl: string, now: ISODateString): VehiclePrice | null {
  if (model.startingPrice === null) return null
  const previousPrice = previous?.listedStartingPrice
  const unchanged = previousPrice?.listPrice.amount === model.startingPrice
  return {
    listPrice: { amount: model.startingPrice, currency: 'ILS' },
    // Keep the original effective date while the price is unchanged.
    validFrom: unchanged && previousPrice ? previousPrice.validFrom : now,
    validUntil: null,
    additionalCosts:
      model.licensingFee === null
        ? []
        : [{ kind: 'licensing_fee', label: LICENSING_FEE_LABEL, amount: { amount: model.licensingFee, currency: 'ILS' } }],
    conditions: model.priceConditions,
    provenance: provenance(sourceUrl, now, 'success'),
  }
}

/** Compares content only, ignoring extraction timestamps. */
function contentKey(model: VehicleModel) {
  const { name, images, officialUrl, listedStartingPrice: p, listedPowertrains, status } = model
  return JSON.stringify({ name, images, officialUrl, status, listedPowertrains, price: p && { a: p.listPrice.amount, c: p.additionalCosts, k: p.conditions } })
}

interface RunInput {
  adapter: ManufacturerAdapter
  sourceUrl: string
  extracted: ExtractedListingModel[]
  issues: ValidationIssue[]
  previous: CollectedManufacturerSnapshot | null
  startedAt: ISODateString
  finishedAt: ISODateString
  runId: string
}

const hasCritical = (issues: ValidationIssue[]) => issues.some((i) => i.severity === 'critical')
const hasWarnings = (issues: ValidationIssue[]) => issues.some((i) => i.severity === 'warning')

function status(
  input: Pick<RunInput, 'adapter' | 'finishedAt' | 'issues'>,
  state: DataCollectionStatus['state'],
  lastSuccessAt: ISODateString | null,
  modelsFound: number,
): DataCollectionStatus {
  return {
    manufacturerId: input.adapter.manufacturerId,
    adapterId: input.adapter.adapterId,
    state,
    lastAttemptAt: input.finishedAt,
    lastSuccessAt,
    nextScheduledAt: new Date(Date.parse(input.finishedAt) + NEXT_RUN_INTERVAL_MS).toISOString(),
    modelsFound,
    openIssueCount: input.issues.filter((i) => i.severity !== 'info').length,
    requiresManualIntervention: hasCritical(input.issues),
  }
}

/**
 * Merges a validated run into the previous snapshot. Runs with critical issues are logged but
 * not published: previously published models stay untouched.
 */
export function buildSnapshot(input: RunInput): CollectedManufacturerSnapshot {
  const { adapter, sourceUrl, extracted, issues, previous, startedAt, finishedAt, runId } = input
  const publish = !hasCritical(issues)
  const changes: DataCollectionChanges = { newModels: 0, removedModels: 0, priceChanges: 0, specificationChanges: 0 }

  const log = (status: ExtractionStatus): DataCollectionLog => ({
    id: runId,
    manufacturerId: adapter.manufacturerId,
    adapterId: adapter.adapterId,
    startedAt,
    finishedAt,
    status,
    modelsExtracted: extracted.length,
    versionsExtracted: 0,
    changes,
    issues,
    published: publish,
  })

  if (!publish) {
    if (!previous) throw new Error('First run failed validation; nothing was published.')
    return {
      ...previous,
      status: status(input, 'needs_attention', previous.status.lastSuccessAt, extracted.length),
      lastRun: log('partial'),
    }
  }

  const previousById = new Map(previous?.models.map((m) => [m.id, m]))
  const priceHistory: PriceHistoryEntry[] = [...(previous?.priceHistory ?? [])]
  const seen = new Set<string>()

  const models: VehicleModel[] = extracted.map((e) => {
    const id = modelIdFor(adapter, e.externalId)
    seen.add(id)
    const before = previousById.get(id)
    const name = e.name ?? before?.name ?? id
    const listedStartingPrice = buildPrice(e, before, sourceUrl, finishedAt)

    if (!before) changes.newModels++
    const priceChanged = listedStartingPrice?.listPrice.amount !== before?.listedStartingPrice?.listPrice.amount
    if (listedStartingPrice && priceChanged) {
      if (before?.listedStartingPrice) changes.priceChanges++
      priceHistory.push({ modelId: id, versionId: null, price: listedStartingPrice.listPrice, effectiveFrom: finishedAt, recordedAt: finishedAt, origin: 'automatic' })
    }

    const model: VehicleModel = {
      id,
      slug: e.slug ?? (slugify(name) || slugify(e.externalId) || id),
      manufacturerId: adapter.manufacturerId,
      name,
      // Not published on the listing page; left unknown rather than guessed.
      modelYear: before?.modelYear ?? null,
      category: before?.category ?? null,
      status: 'active',
      description: before?.description ?? null,
      images: e.imageUrl ? [{ url: e.imageUrl, alt: { en: name }, kind: 'exterior', sourceUrl }] : [],
      versions: before?.versions ?? [],
      listedStartingPrice,
      listedPowertrains: e.listedPowertrains,
      officialUrl: e.officialUrl,
      firstSeenAt: before?.firstSeenAt ?? finishedAt,
      updatedAt: finishedAt,
      provenance: provenance(sourceUrl, finishedAt, hasWarnings(issues) ? 'partial' : 'success'),
    }
    if (before && !priceChanged && contentKey(before) !== contentKey(model)) changes.specificationChanges++
    if (before && contentKey(before) === contentKey(model)) model.updatedAt = before.updatedAt
    return model
  })

  // Models that disappeared from the listing are kept but marked discontinued.
  for (const old of previous?.models ?? []) {
    if (seen.has(old.id)) continue
    if (old.status === 'active') changes.removedModels++
    models.push({ ...old, status: 'discontinued' })
  }

  return {
    schemaVersion: 1,
    manufacturerId: adapter.manufacturerId,
    adapterId: adapter.adapterId,
    sourceUrl,
    baselineCollectedAt: previous?.baselineCollectedAt ?? finishedAt,
    publishedAt: finishedAt,
    models,
    priceHistory,
    status: status(input, hasWarnings(issues) ? 'incomplete' : 'healthy', finishedAt, extracted.length),
    lastRun: log(hasWarnings(issues) ? 'partial' : 'success'),
  }
}

/** Records a run that could not fetch or parse the source at all. */
export function buildFailedSnapshot(
  previous: CollectedManufacturerSnapshot,
  input: Pick<RunInput, 'adapter' | 'startedAt' | 'finishedAt' | 'runId'>,
  errorMessage: string,
): CollectedManufacturerSnapshot {
  const issues: ValidationIssue[] = []
  return {
    ...previous,
    status: status({ ...input, issues }, 'failed', previous.status.lastSuccessAt, 0),
    lastRun: {
      id: input.runId,
      manufacturerId: input.adapter.manufacturerId,
      adapterId: input.adapter.adapterId,
      startedAt: input.startedAt,
      finishedAt: input.finishedAt,
      status: 'failed',
      modelsExtracted: 0,
      versionsExtracted: 0,
      changes: { newModels: 0, removedModels: 0, priceChanges: 0, specificationChanges: 0 },
      issues,
      published: false,
      errorMessage,
    },
  }
}
