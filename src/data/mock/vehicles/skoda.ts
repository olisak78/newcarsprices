// MOCK DATA — illustrative only, not actual Škoda Israel prices or specifications.
import { defineModel, EQUIPMENT, TOP_TRIM_EXTRAS } from '../builders'
import { manufacturerById } from './_shared'

const skoda = manufacturerById('skoda')

export const skodaModels = [
  defineModel(skoda, {
    slug: 'fabia',
    name: 'Fabia',
    category: 'hatchback',
    modelYear: 2026,
    firstSeenAt: '2024-09-15',
    updatedAt: '2026-11-01',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'petrol', displacementCc: 999, cylinders: 3, powerHp: 95, torqueNm: 175 },
      transmission: { type: 'dct', gears: 7, drivetrain: 'fwd' },
      performance: { acceleration0to100S: 10.6, topSpeedKmh: 195, fuelConsumptionL100km: 5.3 },
      dimensions: { lengthMm: 4108, widthMm: 1780, heightMm: 1459, wheelbaseMm: 2564, trunkCapacityL: 380, curbWeightKg: 1150 },
      safetyRatings: { israeliSafetyLevel: 5, pollutionGrade: 11, euroNcapStars: 5 },
    },
    baseEquipment: EQUIPMENT.entry,
    versions: [
      { name: 'Ambition', powertrain: 'petrol', price: 119900 },
      { name: 'Style', powertrain: 'petrol', price: 132900, extraEquipment: { infotainment: ['digital_cluster'] } },
    ],
  }),
  defineModel(skoda, {
    slug: 'octavia',
    name: 'Octavia',
    category: 'liftback',
    modelYear: 2026,
    firstSeenAt: '2024-09-15',
    updatedAt: '2026-12-12',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'petrol', displacementCc: 1498, cylinders: 4, powerHp: 150, torqueNm: 250 },
      transmission: { type: 'dct', gears: 7, drivetrain: 'fwd' },
      performance: { acceleration0to100S: 8.6, topSpeedKmh: 226, fuelConsumptionL100km: 5.5 },
      dimensions: { lengthMm: 4698, widthMm: 1829, heightMm: 1470, wheelbaseMm: 2686, groundClearanceMm: 135, trunkCapacityL: 600, curbWeightKg: 1385 },
      safetyRatings: { israeliSafetyLevel: 6, pollutionGrade: 9, euroNcapStars: 5, airbagCount: 9 },
    },
    baseEquipment: EQUIPMENT.mid,
    versions: [
      { name: 'Ambition', powertrain: 'mild_hybrid', price: 154900, previousPrices: [['2026-02-01', 152900]], priceValidFrom: '2026-12-12' },
      { name: 'Style', powertrain: 'mild_hybrid', price: 169900, extraEquipment: TOP_TRIM_EXTRAS },
    ],
  }),
  defineModel(skoda, {
    slug: 'kodiaq',
    name: 'Kodiaq',
    category: 'suv',
    modelYear: 2026,
    firstSeenAt: '2025-04-01',
    updatedAt: '2026-12-12',
    baseSpecs: {
      capacity: { seats: 7, doors: 5 },
      engine: { fuel: 'petrol', displacementCc: 1498, cylinders: 4, powerHp: 150, torqueNm: 250 },
      transmission: { type: 'dct', gears: 7, drivetrain: 'fwd' },
      performance: { acceleration0to100S: 9.7, topSpeedKmh: 207, fuelConsumptionL100km: 6.3 },
      dimensions: { lengthMm: 4758, widthMm: 1864, heightMm: 1659, wheelbaseMm: 2791, groundClearanceMm: 188, trunkCapacityL: 340, curbWeightKg: 1663 },
      safetyRatings: { israeliSafetyLevel: 7, pollutionGrade: 13, euroNcapStars: 5 },
    },
    baseEquipment: EQUIPMENT.mid,
    versions: [
      { name: 'Selection', powertrain: 'mild_hybrid', price: 214900 },
      { name: 'Sportline 4x4', powertrain: 'petrol', price: 249900, specs: { engine: { displacementCc: 1984, powerHp: 204, torqueNm: 320 }, transmission: { drivetrain: 'awd' }, performance: { acceleration0to100S: 7.8 } }, extraEquipment: TOP_TRIM_EXTRAS },
    ],
  }),
  defineModel(skoda, {
    slug: 'elroq',
    name: 'Elroq',
    category: 'crossover',
    modelYear: 2026,
    firstSeenAt: '2026-11-20',
    updatedAt: '2026-12-12',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'electricity', powerHp: 204, torqueNm: 310, electricMotorCount: 1 },
      transmission: { type: 'single_speed', drivetrain: 'rwd' },
      performance: { acceleration0to100S: 8.0, topSpeedKmh: 160 },
      electric: { batteryCapacityKwh: 59, rangeKm: 403, rangeStandard: 'WLTP', acChargingPowerKw: 11, dcChargingPowerKw: 165, dcCharge10to80Min: 24, connectors: ['type2', 'ccs2'] },
      dimensions: { lengthMm: 4488, widthMm: 1884, heightMm: 1625, wheelbaseMm: 2765, trunkCapacityL: 470 },
      safetyRatings: { euroNcapStars: 5 },
    },
    baseEquipment: EQUIPMENT.ev,
    versions: [
      { name: '60', powertrain: 'electric', price: 189900, previousPrices: [['2026-11-20', 194900]], priceValidFrom: '2026-12-12' },
      { name: '85', powertrain: 'electric', price: 214900, specs: { engine: { powerHp: 286 }, performance: { acceleration0to100S: 6.6, topSpeedKmh: 180 }, electric: { batteryCapacityKwh: 82, rangeKm: 580, dcChargingPowerKw: 175 } } },
    ],
  }),
]
