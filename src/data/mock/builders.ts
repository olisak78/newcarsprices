/**
 * MOCK DATA BUILDERS
 *
 * Helpers that expand compact model definitions into fully-shaped domain objects.
 * Everything produced here is tagged `origin: 'mock'`. None of the prices or
 * specifications represent verified real-world information.
 */
import type {
  BodyCategory,
  DataProvenance,
  EquipmentCategory,
  EquipmentSpecs,
  ISODateString,
  LocalizedText,
  Manufacturer,
  Money,
  Powertrain,
  PriceHistoryEntry,
  VehicleModel,
  VehicleModelStatus,
  VehicleSpecifications,
  VehicleVersion,
} from '../../types'
import { toEquipmentItems, type EquipmentCode, type EquipmentCodes } from './equipmentCatalog'

export const MOCK_NOTE = 'Illustrative mock data for frontend development. Not verified real-world information.'

export const ils = (amount: number): Money => ({ amount, currency: 'ILS' })

export function mockProvenance(sourceUrl: string | null, extractedAt: ISODateString | null): DataProvenance {
  return {
    origin: 'mock',
    sourceId: null,
    sourceUrl,
    extractionStatus: extractedAt ? 'success' : 'not_attempted',
    lastExtractedAt: extractedAt,
    lastVerifiedAt: null,
    verifiedBy: null,
    notes: MOCK_NOTE,
  }
}

/** Spec sections without equipment; equipment is expressed with catalogue codes. */
type SpecSections = Omit<VehicleSpecifications, 'equipment'>
export type SpecOverrides = { [K in keyof SpecSections]?: Partial<NonNullable<SpecSections[K]>> | null }

export interface MockVersionInput {
  name: string
  powertrain: Powertrain
  /** Current list price in ILS, or null when the source has not published one. */
  price: number | null
  /** Previous prices, oldest first, as [effectiveFrom, amount]. */
  previousPrices?: [ISODateString, number][]
  priceValidFrom?: ISODateString
  specs?: SpecOverrides
  /** Equipment in addition to the model's base equipment. */
  extraEquipment?: EquipmentCodes
}

export interface MockModelInput {
  slug: string
  name: string
  category: BodyCategory
  modelYear: number
  status?: VehicleModelStatus
  firstSeenAt: ISODateString
  updatedAt: ISODateString
  description?: LocalizedText
  baseSpecs: SpecOverrides
  baseEquipment: EquipmentCodes
  versions: MockVersionInput[]
}

export interface MockModelRecord {
  model: VehicleModel
  priceHistory: PriceHistoryEntry[]
}

const EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
  'safety',
  'driverAssistance',
  'infotainment',
  'connectivity',
  'comfort',
]

function buildEquipment(base: EquipmentCodes, extra: EquipmentCodes = {}): EquipmentSpecs {
  const result: EquipmentSpecs = {}
  for (const category of EQUIPMENT_CATEGORIES) {
    const codes = new Set<EquipmentCode>([...(base[category] ?? []), ...(extra[category] ?? [])])
    if (codes.size > 0) result[category] = toEquipmentItems([...codes])
  }
  return result
}

function mergeSection<T extends object>(base: Partial<T> | null | undefined, override: Partial<T> | null | undefined) {
  if (override === null) return null
  if (!base && !override) return null
  return { ...base, ...override } as T
}

function buildSpecs(base: SpecOverrides, version: MockVersionInput, baseEquipment: EquipmentCodes): VehicleSpecifications {
  const o = version.specs ?? {}
  const hasPlug = version.powertrain === 'electric' || version.powertrain === 'plug_in_hybrid'
  return {
    capacity: { ...base.capacity, ...o.capacity },
    engine: { ...base.engine, ...o.engine },
    transmission: { ...base.transmission, ...o.transmission },
    performance: { ...base.performance, ...o.performance },
    electric: hasPlug ? mergeSection(base.electric, o.electric) : null,
    dimensions: { ...base.dimensions, ...o.dimensions },
    safetyRatings: { ...base.safetyRatings, ...o.safetyRatings },
    equipment: buildEquipment(baseEquipment, version.extraEquipment),
  }
}

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

export function defineModel(manufacturer: Manufacturer, input: MockModelInput): MockModelRecord {
  const modelId = `${manufacturer.slug}-${input.slug}`
  const sourceUrl = manufacturer.officialWebsiteUrl
  const priceHistory: PriceHistoryEntry[] = []

  const versions: VehicleVersion[] = input.versions.map((v) => {
    const id = `${modelId}-${slugify(v.name)}`
    const validFrom = v.priceValidFrom ?? input.updatedAt
    for (const [effectiveFrom, amount] of v.previousPrices ?? []) {
      priceHistory.push({ modelId, versionId: id, price: ils(amount), effectiveFrom, recordedAt: effectiveFrom, origin: 'mock' })
    }
    if (v.price !== null) {
      priceHistory.push({ modelId, versionId: id, price: ils(v.price), effectiveFrom: validFrom, recordedAt: validFrom, origin: 'mock' })
    }
    return {
      id,
      modelId,
      name: v.name,
      code: null,
      powertrain: v.powertrain,
      price:
        v.price === null
          ? null
          : {
              listPrice: ils(v.price),
              validFrom,
              validUntil: null,
              additionalCosts: [],
              conditions: null,
              provenance: mockProvenance(sourceUrl, input.updatedAt),
            },
      specifications: buildSpecs(input.baseSpecs, v, input.baseEquipment),
      isAvailable: true,
      provenance: mockProvenance(sourceUrl, input.updatedAt),
    }
  })

  return {
    model: {
      id: modelId,
      slug: input.slug,
      manufacturerId: manufacturer.id,
      name: input.name,
      modelYear: input.modelYear,
      category: input.category,
      status: input.status ?? 'active',
      description: input.description ?? null,
      images: [],
      versions,
      listedStartingPrice: null,
      listedPowertrains: [],
      officialUrl: null,
      firstSeenAt: input.firstSeenAt,
      updatedAt: input.updatedAt,
      provenance: mockProvenance(sourceUrl, input.updatedAt),
    },
    priceHistory,
  }
}

/** Reusable equipment baselines to keep model definitions short. */
export const EQUIPMENT = {
  entry: {
    safety: ['aeb', 'esc', 'airbags_curtain', 'tpms'],
    driverAssistance: ['lane_keep', 'rear_camera', 'traffic_sign'],
    infotainment: ['screen_8'],
    connectivity: ['carplay'],
    comfort: ['keyless'],
  },
  mid: {
    safety: ['aeb', 'esc', 'airbags_curtain', 'tpms', 'knee_airbag'],
    driverAssistance: ['lane_keep', 'adaptive_cruise', 'blind_spot', 'rear_camera', 'traffic_sign', 'parking_sensors'],
    infotainment: ['screen_10', 'digital_cluster'],
    connectivity: ['wireless_carplay', 'connected_app'],
    comfort: ['keyless', 'dual_climate'],
  },
  ev: {
    safety: ['aeb', 'esc', 'airbags_curtain', 'tpms'],
    driverAssistance: [
      'lane_keep',
      'adaptive_cruise',
      'blind_spot',
      'rear_cross_traffic',
      'rear_camera',
      'parking_sensors',
      'traffic_sign',
      'driver_monitoring',
    ],
    infotainment: ['screen_12', 'digital_cluster'],
    connectivity: ['wireless_carplay', 'connected_app', 'ota', 'wireless_charging'],
    comfort: ['keyless', 'dual_climate', 'heat_pump'],
  },
} satisfies Record<string, EquipmentCodes>

export const TOP_TRIM_EXTRAS: EquipmentCodes = {
  driverAssistance: ['camera_360', 'rear_cross_traffic'],
  comfort: ['heated_seats', 'power_seat', 'leather', 'power_tailgate'],
  connectivity: ['wireless_charging'],
}
