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
  VehicleSpecifications,
  VehicleVersion,
} from '../src/types'
import type { ExtractedListingModel, ExtractedTrim, ManufacturerAdapter } from './adapters/types'
import { modelIdFor, versionIdsFor } from './ids'
import { slugify } from './normalize'

export { modelIdFor } from './ids'

const LICENSING_FEE_LABEL = { en: 'Licensing fee (incl. VAT)', he: 'אגרת רישוי (כולל מע"מ)' }
const NEXT_RUN_INTERVAL_MS = 24 * 60 * 60 * 1000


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

interface PriceInput {
  price: number | null
  licensingFee: number | null
  conditions: ExtractedListingModel['priceConditions']
}

function buildPrice(input: PriceInput, previousPrice: VehiclePrice | null | undefined, sourceUrl: string, now: ISODateString): VehiclePrice | null {
  if (input.price === null) return null
  const unchanged = previousPrice?.listPrice.amount === input.price
  return {
    listPrice: { amount: input.price, currency: 'ILS' },
    // Keep the original effective date while the price is unchanged.
    validFrom: unchanged && previousPrice ? previousPrice.validFrom : now,
    validUntil: null,
    additionalCosts:
      input.licensingFee === null
        ? []
        : [{ kind: 'licensing_fee', label: LICENSING_FEE_LABEL, amount: { amount: input.licensingFee, currency: 'ILS' } }],
    conditions: input.conditions,
    provenance: provenance(sourceUrl, now, 'success'),
  }
}

const priceKey = (p: VehiclePrice | null) => p && { a: p.listPrice.amount, c: p.additionalCosts, k: p.conditions }

/** Compares content only, ignoring extraction timestamps. */
function contentKey(model: VehicleModel) {
  const { name, images, officialUrl, listedStartingPrice, listedPowertrains, status, versions } = model
  return JSON.stringify({
    name,
    images,
    officialUrl,
    status,
    listedPowertrains,
    price: priceKey(listedStartingPrice),
    versions: versions.map((v) => ({ id: v.id, name: v.name, code: v.code, available: v.isAvailable, price: priceKey(v.price) })),
  })
}

/** Listing pages carry no technical data; specifications stay empty until a source provides them. */
const EMPTY_SPECIFICATIONS: VehicleSpecifications = {
  capacity: {},
  engine: {},
  transmission: {},
  performance: {},
  electric: null,
  dimensions: {},
  safetyRatings: {},
  equipment: {},
}

/** Builds trim versions; trims missing from this run are kept but marked unavailable. */
function buildVersions(
  modelId: string,
  trims: ExtractedTrim[],
  previous: VehicleVersion[],
  sourceUrl: string,
  now: ISODateString,
): VehicleVersion[] {
  if (trims.length === 0) return previous
  const ids = versionIdsFor(modelId, trims)
  const versions: VehicleVersion[] = trims.map((trim, i) => {
    const before = previous.find((v) => v.id === ids[i])
    return {
      id: ids[i],
      modelId,
      name: trim.name ?? before?.name ?? ids[i],
      code: trim.code,
      powertrain: before?.powertrain ?? null,
      price: buildPrice({ price: trim.price, licensingFee: trim.licensingFee, conditions: null }, before?.price, sourceUrl, now),
      specifications: before?.specifications ?? EMPTY_SPECIFICATIONS,
      isAvailable: true,
      provenance: provenance(sourceUrl, now, trim.price === null ? 'partial' : 'success'),
    }
  })
  for (const old of previous) if (!ids.includes(old.id)) versions.push({ ...old, isAvailable: false })
  return versions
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
    const listedStartingPrice = buildPrice({ price: e.startingPrice, licensingFee: e.licensingFee, conditions: e.priceConditions }, before?.listedStartingPrice, sourceUrl, finishedAt)

    if (!before) changes.newModels++
    /** Appends a history point when a price series (model or trim) is new or has changed. */
    const track = (price: VehiclePrice | null, previousPrice: VehiclePrice | null | undefined, versionId: string | null) => {
      if (!price || price.listPrice.amount === previousPrice?.listPrice.amount) return false
      if (previousPrice) changes.priceChanges++
      priceHistory.push({ modelId: id, versionId, price: price.listPrice, effectiveFrom: finishedAt, recordedAt: finishedAt, origin: 'automatic' })
      return true
    }

    const versions = buildVersions(id, e.trims, before?.versions ?? [], sourceUrl, finishedAt)
    // When trims are published, their prices form the history; the headline price would double-count changes.
    const priceChanged =
      e.trims.length > 0
        ? versions.map((v) => track(v.isAvailable ? v.price : null, before?.versions.find((b) => b.id === v.id)?.price, v.id)).some(Boolean)
        : track(listedStartingPrice, before?.listedStartingPrice, null)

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
      versions,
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
