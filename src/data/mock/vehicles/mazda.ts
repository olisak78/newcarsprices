// MOCK DATA — illustrative only, not actual Mazda Israel prices or specifications.
import { defineModel, EQUIPMENT, TOP_TRIM_EXTRAS } from '../builders'
import { manufacturerById } from './_shared'

const mazda = manufacturerById('mazda')

export const mazdaModels = [
  defineModel(mazda, {
    slug: 'mazda3',
    name: 'Mazda3',
    category: 'hatchback',
    modelYear: 2026,
    firstSeenAt: '2025-03-10',
    updatedAt: '2026-12-20',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'petrol', displacementCc: 1998, cylinders: 4, powerHp: 150, torqueNm: 213 },
      transmission: { type: 'automatic', gears: 6, drivetrain: 'fwd' },
      performance: { acceleration0to100S: 10.4, topSpeedKmh: 203, fuelConsumptionL100km: 6.4, co2GKm: 145 },
      dimensions: { lengthMm: 4460, widthMm: 1795, heightMm: 1435, wheelbaseMm: 2725, groundClearanceMm: 140, trunkCapacityL: 351, curbWeightKg: 1385 },
      safetyRatings: { israeliSafetyLevel: 6, pollutionGrade: 12, euroNcapStars: 5, airbagCount: 7 },
    },
    baseEquipment: EQUIPMENT.mid,
    versions: [
      { name: 'Comfort', powertrain: 'mild_hybrid', price: 159900, previousPrices: [['2026-06-01', 164900]], priceValidFrom: '2026-12-20' },
      { name: 'Executive', powertrain: 'mild_hybrid', price: 172900 },
      { name: 'Premium', powertrain: 'mild_hybrid', price: 186900, extraEquipment: TOP_TRIM_EXTRAS },
    ],
  }),
  defineModel(mazda, {
    slug: 'cx-30',
    name: 'CX-30',
    category: 'crossover',
    modelYear: 2026,
    firstSeenAt: '2025-02-01',
    updatedAt: '2026-11-15',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'petrol', displacementCc: 1998, cylinders: 4, powerHp: 150, torqueNm: 213 },
      transmission: { type: 'automatic', gears: 6, drivetrain: 'fwd' },
      performance: { acceleration0to100S: 10.1, topSpeedKmh: 200, fuelConsumptionL100km: 6.5 },
      dimensions: { lengthMm: 4395, widthMm: 1795, heightMm: 1540, wheelbaseMm: 2655, groundClearanceMm: 175, trunkCapacityL: 430, curbWeightKg: 1430 },
      safetyRatings: { israeliSafetyLevel: 6, pollutionGrade: 13, euroNcapStars: 5, airbagCount: 7 },
    },
    baseEquipment: EQUIPMENT.mid,
    versions: [
      { name: 'Comfort', powertrain: 'mild_hybrid', price: 169900 },
      { name: 'Premium', powertrain: 'mild_hybrid', price: 192900, extraEquipment: TOP_TRIM_EXTRAS },
    ],
  }),
  defineModel(mazda, {
    slug: 'cx-5',
    name: 'CX-5',
    category: 'suv',
    modelYear: 2026,
    firstSeenAt: '2025-01-15',
    updatedAt: '2026-12-20',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'petrol', displacementCc: 2488, cylinders: 4, powerHp: 194, torqueNm: 258 },
      transmission: { type: 'automatic', gears: 6, drivetrain: 'fwd' },
      performance: { acceleration0to100S: 9.2, topSpeedKmh: 195, fuelConsumptionL100km: 7.4 },
      dimensions: { lengthMm: 4575, widthMm: 1845, heightMm: 1680, wheelbaseMm: 2700, groundClearanceMm: 200, trunkCapacityL: 522, curbWeightKg: 1600 },
      safetyRatings: { israeliSafetyLevel: 7, pollutionGrade: 14, euroNcapStars: 5, airbagCount: 6 },
    },
    baseEquipment: EQUIPMENT.mid,
    versions: [
      { name: 'Comfort', powertrain: 'petrol', price: 189900, previousPrices: [['2026-03-01', 199900]], priceValidFrom: '2026-12-20' },
      { name: 'Executive', powertrain: 'petrol', price: 204900 },
      { name: 'Premium', powertrain: 'petrol', price: 219900, specs: { transmission: { drivetrain: 'awd' } }, extraEquipment: TOP_TRIM_EXTRAS },
    ],
  }),
  defineModel(mazda, {
    slug: 'cx-60',
    name: 'CX-60',
    category: 'suv',
    modelYear: 2026,
    firstSeenAt: '2026-11-28',
    updatedAt: '2026-12-02',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'petrol', displacementCc: 2488, cylinders: 4, powerHp: 327, torqueNm: 500 },
      transmission: { type: 'automatic', gears: 8, drivetrain: 'awd' },
      performance: { acceleration0to100S: 5.8, topSpeedKmh: 200, fuelConsumptionL100km: 1.5 },
      electric: { batteryCapacityKwh: 17.8, rangeKm: 63, rangeStandard: 'WLTP', acChargingPowerKw: 7.2, acFullChargeHours: 2.3, connectors: ['type2'] },
      dimensions: { lengthMm: 4745, widthMm: 1890, heightMm: 1680, wheelbaseMm: 2870, trunkCapacityL: 570, curbWeightKg: 2055 },
      safetyRatings: { israeliSafetyLevel: 8, euroNcapStars: 5 },
    },
    baseEquipment: EQUIPMENT.ev,
    versions: [
      { name: 'Homura PHEV', powertrain: 'plug_in_hybrid', price: 279900, extraEquipment: TOP_TRIM_EXTRAS },
    ],
  }),
]
