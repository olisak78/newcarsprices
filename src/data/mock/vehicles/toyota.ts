// MOCK DATA — illustrative only, not actual Toyota Israel prices or specifications.
import { defineModel, EQUIPMENT, TOP_TRIM_EXTRAS } from '../builders'
import { manufacturerById } from './_shared'

const toyota = manufacturerById('toyota')

export const toyotaModels = [
  defineModel(toyota, {
    slug: 'corolla-hybrid',
    name: 'Corolla Hybrid',
    category: 'sedan',
    modelYear: 2026,
    firstSeenAt: '2024-12-01',
    updatedAt: '2026-12-18',
    baseSpecs: {
      capacity: { seats: 5, doors: 4 },
      engine: { fuel: 'petrol', displacementCc: 1798, cylinders: 4, powerHp: 140, torqueNm: 142 },
      transmission: { type: 'e_cvt', drivetrain: 'fwd' },
      performance: { acceleration0to100S: 9.1, topSpeedKmh: 180, fuelConsumptionL100km: 4.4, co2GKm: 100 },
      dimensions: { lengthMm: 4630, widthMm: 1780, heightMm: 1435, wheelbaseMm: 2700, groundClearanceMm: 135, trunkCapacityL: 471, curbWeightKg: 1385 },
      safetyRatings: { israeliSafetyLevel: 7, pollutionGrade: 3, euroNcapStars: 5, airbagCount: 7 },
    },
    baseEquipment: EQUIPMENT.mid,
    versions: [
      { name: 'Sun', powertrain: 'hybrid', price: 148900, previousPrices: [['2026-04-01', 144900]], priceValidFrom: '2026-12-18' },
      { name: 'Sun Plus', powertrain: 'hybrid', price: 156900 },
      { name: 'Executive', powertrain: 'hybrid', price: 169900, extraEquipment: TOP_TRIM_EXTRAS },
    ],
  }),
  defineModel(toyota, {
    slug: 'yaris-cross',
    name: 'Yaris Cross Hybrid',
    category: 'crossover',
    modelYear: 2026,
    firstSeenAt: '2025-01-10',
    updatedAt: '2026-10-05',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'petrol', displacementCc: 1490, cylinders: 3, powerHp: 130, torqueNm: 120 },
      transmission: { type: 'e_cvt', drivetrain: 'fwd' },
      performance: { acceleration0to100S: 10.2, topSpeedKmh: 170, fuelConsumptionL100km: 4.5 },
      dimensions: { lengthMm: 4180, widthMm: 1765, heightMm: 1590, wheelbaseMm: 2560, groundClearanceMm: 170, trunkCapacityL: 397, curbWeightKg: 1250 },
      safetyRatings: { israeliSafetyLevel: 6, pollutionGrade: 3, euroNcapStars: 5 },
    },
    baseEquipment: EQUIPMENT.entry,
    versions: [
      { name: 'City', powertrain: 'hybrid', price: 139900 },
      { name: 'Style', powertrain: 'hybrid', price: 152900, extraEquipment: { driverAssistance: ['adaptive_cruise', 'blind_spot'] } },
    ],
  }),
  defineModel(toyota, {
    slug: 'c-hr',
    name: 'C-HR',
    category: 'crossover',
    modelYear: 2026,
    firstSeenAt: '2025-05-20',
    updatedAt: '2026-12-18',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'petrol', displacementCc: 1798, cylinders: 4, powerHp: 140, torqueNm: 142 },
      transmission: { type: 'e_cvt', drivetrain: 'fwd' },
      performance: { acceleration0to100S: 9.9, topSpeedKmh: 170, fuelConsumptionL100km: 4.8 },
      dimensions: { lengthMm: 4360, widthMm: 1830, heightMm: 1560, wheelbaseMm: 2640, trunkCapacityL: 388, curbWeightKg: 1450 },
      safetyRatings: { israeliSafetyLevel: 7, pollutionGrade: 3 },
    },
    baseEquipment: EQUIPMENT.mid,
    versions: [
      { name: 'Dynamic', powertrain: 'hybrid', price: 174900, previousPrices: [['2026-05-01', 179900]], priceValidFrom: '2026-12-18' },
      { name: 'GR Sport', powertrain: 'hybrid', price: 194900, specs: { engine: { displacementCc: 1987, powerHp: 197, torqueNm: 206 }, performance: { acceleration0to100S: 8.1 } }, extraEquipment: TOP_TRIM_EXTRAS },
    ],
  }),
  defineModel(toyota, {
    slug: 'rav4',
    name: 'RAV4',
    category: 'suv',
    modelYear: 2026,
    firstSeenAt: '2024-11-01',
    updatedAt: '2026-09-12',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'petrol', displacementCc: 2487, cylinders: 4, powerHp: 218, torqueNm: 221 },
      transmission: { type: 'e_cvt', drivetrain: 'fwd' },
      performance: { acceleration0to100S: 8.4, topSpeedKmh: 180, fuelConsumptionL100km: 5.6 },
      electric: { batteryCapacityKwh: 18.1, rangeKm: 75, rangeStandard: 'WLTP', acChargingPowerKw: 6.6, acFullChargeHours: 2.5, connectors: ['type2'] },
      dimensions: { lengthMm: 4600, widthMm: 1855, heightMm: 1685, wheelbaseMm: 2690, groundClearanceMm: 195, trunkCapacityL: 580, curbWeightKg: 1680 },
      safetyRatings: { israeliSafetyLevel: 7, pollutionGrade: 5, euroNcapStars: 5 },
    },
    baseEquipment: EQUIPMENT.mid,
    versions: [
      { name: 'Hybrid Experience', powertrain: 'hybrid', price: 199900 },
      { name: 'Plug-in Executive', powertrain: 'plug_in_hybrid', price: 259900, specs: { engine: { powerHp: 306 }, transmission: { drivetrain: 'awd' }, performance: { acceleration0to100S: 6.0, fuelConsumptionL100km: 1.0 } }, extraEquipment: TOP_TRIM_EXTRAS },
    ],
  }),
  defineModel(toyota, {
    slug: 'bz4x',
    name: 'bZ4X',
    category: 'suv',
    modelYear: 2026,
    firstSeenAt: '2026-12-10',
    updatedAt: '2026-12-10',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'electricity', powerHp: 224, electricMotorCount: 1 },
      transmission: { type: 'single_speed', drivetrain: 'fwd' },
      performance: { acceleration0to100S: 7.4, topSpeedKmh: 160, energyConsumptionKwh100km: 15.5 },
      electric: { batteryCapacityKwh: 74.7, rangeKm: 568, rangeStandard: 'WLTP', acChargingPowerKw: 11, dcChargingPowerKw: 150, dcCharge10to80Min: 28, connectors: ['type2', 'ccs2'] },
      dimensions: { lengthMm: 4690, widthMm: 1860, heightMm: 1650, wheelbaseMm: 2850, trunkCapacityL: 452 },
      safetyRatings: { israeliSafetyLevel: 8 },
    },
    baseEquipment: EQUIPMENT.ev,
    versions: [
      // Price intentionally missing: models a newly detected model awaiting pricing.
      { name: 'Premium', powertrain: 'electric', price: null },
    ],
  }),
]
