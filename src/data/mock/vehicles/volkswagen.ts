// MOCK DATA — illustrative only, not actual Volkswagen Israel prices or specifications.
import { defineModel, EQUIPMENT, TOP_TRIM_EXTRAS } from '../builders'
import { manufacturerById } from './_shared'

const vw = manufacturerById('volkswagen')

export const volkswagenModels = [
  defineModel(vw, {
    slug: 'polo',
    name: 'Polo',
    category: 'hatchback',
    modelYear: 2026,
    firstSeenAt: '2024-09-15',
    updatedAt: '2026-11-01',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'petrol', displacementCc: 999, cylinders: 3, powerHp: 95, torqueNm: 175 },
      transmission: { type: 'dct', gears: 7, drivetrain: 'fwd' },
      performance: { acceleration0to100S: 10.8, topSpeedKmh: 187, fuelConsumptionL100km: 5.4 },
      dimensions: { lengthMm: 4074, widthMm: 1751, heightMm: 1451, wheelbaseMm: 2552, trunkCapacityL: 351, curbWeightKg: 1150 },
      safetyRatings: { israeliSafetyLevel: 5, pollutionGrade: 11 },
    },
    baseEquipment: EQUIPMENT.entry,
    versions: [
      { name: 'Life', powertrain: 'petrol', price: 124900 },
      { name: 'Style', powertrain: 'petrol', price: 136900 },
    ],
  }),
  defineModel(vw, {
    slug: 't-roc',
    name: 'T-Roc',
    category: 'crossover',
    modelYear: 2026,
    firstSeenAt: '2025-01-20',
    updatedAt: '2026-12-12',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'petrol', displacementCc: 1498, cylinders: 4, powerHp: 150, torqueNm: 250 },
      transmission: { type: 'dct', gears: 7, drivetrain: 'fwd' },
      performance: { acceleration0to100S: 8.5, topSpeedKmh: 212, fuelConsumptionL100km: 6.0 },
      dimensions: { lengthMm: 4251, widthMm: 1819, heightMm: 1573, wheelbaseMm: 2593, trunkCapacityL: 445, curbWeightKg: 1350 },
      safetyRatings: { israeliSafetyLevel: 6, pollutionGrade: 12, euroNcapStars: 5 },
    },
    baseEquipment: EQUIPMENT.mid,
    versions: [
      { name: 'Life', powertrain: 'mild_hybrid', price: 164900, previousPrices: [['2026-04-01', 161900]], priceValidFrom: '2026-12-12' },
      { name: 'R-Line', powertrain: 'mild_hybrid', price: 184900, extraEquipment: TOP_TRIM_EXTRAS },
    ],
  }),
  defineModel(vw, {
    slug: 'tiguan',
    name: 'Tiguan',
    category: 'suv',
    modelYear: 2026,
    firstSeenAt: '2025-03-15',
    updatedAt: '2026-10-28',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'petrol', displacementCc: 1498, cylinders: 4, powerHp: 150, torqueNm: 250 },
      transmission: { type: 'dct', gears: 7, drivetrain: 'fwd' },
      performance: { acceleration0to100S: 9.1, topSpeedKmh: 204, fuelConsumptionL100km: 6.2 },
      dimensions: { lengthMm: 4539, widthMm: 1842, heightMm: 1656, wheelbaseMm: 2681, groundClearanceMm: 190, trunkCapacityL: 652, curbWeightKg: 1620 },
      safetyRatings: { israeliSafetyLevel: 7, pollutionGrade: 13, euroNcapStars: 5 },
    },
    baseEquipment: EQUIPMENT.mid,
    versions: [
      { name: 'Life', powertrain: 'mild_hybrid', price: 219900 },
      { name: 'eHybrid Elegance', powertrain: 'plug_in_hybrid', price: 259900, specs: { engine: { powerHp: 272, torqueNm: 400 }, transmission: { gears: 6 }, performance: { acceleration0to100S: 7.4, fuelConsumptionL100km: 0.4 }, electric: { batteryCapacityKwh: 19.7, rangeKm: 120, rangeStandard: 'WLTP', acChargingPowerKw: 11, dcChargingPowerKw: 50, dcCharge10to80Min: 23, connectors: ['type2', 'ccs2'] }, safetyRatings: { pollutionGrade: 2 } }, extraEquipment: TOP_TRIM_EXTRAS },
    ],
  }),
  defineModel(vw, {
    slug: 'id-4',
    name: 'ID.4',
    category: 'suv',
    modelYear: 2026,
    firstSeenAt: '2024-07-15',
    updatedAt: '2026-12-12',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'electricity', powerHp: 286, torqueNm: 545, electricMotorCount: 1 },
      transmission: { type: 'single_speed', drivetrain: 'rwd' },
      performance: { acceleration0to100S: 6.7, topSpeedKmh: 180, energyConsumptionKwh100km: 16.7 },
      electric: { batteryCapacityKwh: 77, rangeKm: 550, rangeStandard: 'WLTP', acChargingPowerKw: 11, dcChargingPowerKw: 135, dcCharge10to80Min: 28, connectors: ['type2', 'ccs2'] },
      dimensions: { lengthMm: 4584, widthMm: 1852, heightMm: 1640, wheelbaseMm: 2771, groundClearanceMm: 210, trunkCapacityL: 543, curbWeightKg: 2124 },
      safetyRatings: { israeliSafetyLevel: 8, pollutionGrade: 1, euroNcapStars: 5 },
    },
    baseEquipment: EQUIPMENT.ev,
    versions: [
      { name: 'Pro', powertrain: 'electric', price: 219900, previousPrices: [['2026-03-01', 229900]], priceValidFrom: '2026-12-12' },
      { name: 'GTX', powertrain: 'electric', price: 259900, specs: { engine: { powerHp: 340, torqueNm: 545, electricMotorCount: 2 }, transmission: { drivetrain: 'awd' }, performance: { acceleration0to100S: 5.4 }, electric: { rangeKm: 516 } }, extraEquipment: TOP_TRIM_EXTRAS },
    ],
  }),
]
