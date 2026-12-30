import type { LocalizedText } from './common'

/*
 * Normalized specification units — every adapter must convert to these:
 *   power: HP · torque: Nm · lengths: mm · volume: L · mass: kg
 *   speed: km/h · battery: kWh · charging power: kW · time: minutes/hours as named.
 * Every field is optional/nullable: missing data must never be invented.
 */

export type TransmissionType = 'manual' | 'automatic' | 'cvt' | 'e_cvt' | 'dct' | 'single_speed'
export type Drivetrain = 'fwd' | 'rwd' | 'awd' | '4wd'
export type FuelType = 'petrol' | 'diesel' | 'electricity'
export type RangeStandard = 'WLTP' | 'NEDC' | 'EPA' | 'CLTC'
export type ChargingConnector = 'type2' | 'ccs2' | 'chademo' | 'gbt'

export interface CapacitySpecs {
  seats?: number | null
  doors?: number | null
}

export interface EngineSpecs {
  fuel?: FuelType | null
  displacementCc?: number | null
  cylinders?: number | null
  /** Combined system output for hybrids/EVs. */
  powerHp?: number | null
  torqueNm?: number | null
  electricMotorCount?: number | null
}

export interface TransmissionSpecs {
  type?: TransmissionType | null
  gears?: number | null
  drivetrain?: Drivetrain | null
}

export interface PerformanceSpecs {
  acceleration0to100S?: number | null
  topSpeedKmh?: number | null
  /** Combined consumption, L/100 km (combustion & hybrid). */
  fuelConsumptionL100km?: number | null
  /** kWh/100 km (electric & plug-in). */
  energyConsumptionKwh100km?: number | null
  co2GKm?: number | null
}

export interface ElectricSpecs {
  batteryCapacityKwh?: number | null
  /** Full electric range. For plug-in hybrids this is the electric-only range. */
  rangeKm?: number | null
  rangeStandard?: RangeStandard | null
  acChargingPowerKw?: number | null
  dcChargingPowerKw?: number | null
  /** Minutes to charge 10–80% at maximum DC power. */
  dcCharge10to80Min?: number | null
  /** Hours for a full AC charge. */
  acFullChargeHours?: number | null
  connectors?: ChargingConnector[] | null
}

export interface DimensionSpecs {
  lengthMm?: number | null
  widthMm?: number | null
  heightMm?: number | null
  wheelbaseMm?: number | null
  groundClearanceMm?: number | null
  trunkCapacityL?: number | null
  curbWeightKg?: number | null
}

export interface SafetyRatings {
  /** Israeli Ministry of Transport safety equipment level (0–8). */
  israeliSafetyLevel?: number | null
  /** Israeli green tax pollution grade (1 = cleanest, 15 = most polluting). */
  pollutionGrade?: number | null
  euroNcapStars?: number | null
  airbagCount?: number | null
}

export type EquipmentCategory = 'safety' | 'driverAssistance' | 'infotainment' | 'connectivity' | 'comfort'

/**
 * One equipment item. `code` is a normalized cross-manufacturer identifier
 * (e.g. "aeb", "adaptive_cruise") used for comparisons; `label` is display text.
 */
export interface EquipmentItem {
  code: string
  label: LocalizedText
}

export type EquipmentSpecs = Partial<Record<EquipmentCategory, EquipmentItem[]>>

export interface VehicleSpecifications {
  capacity: CapacitySpecs
  engine: EngineSpecs
  transmission: TransmissionSpecs
  performance: PerformanceSpecs
  /** Present only for electrified powertrains with a plug (EV, PHEV). */
  electric: ElectricSpecs | null
  dimensions: DimensionSpecs
  safetyRatings: SafetyRatings
  equipment: EquipmentSpecs
}
