// MOCK DATA — illustrative only, not actual MG Israel prices or specifications.
import { defineModel, EQUIPMENT, TOP_TRIM_EXTRAS } from '../builders'
import { manufacturerById } from './_shared'

const mg = manufacturerById('mg')

export const mgModels = [
  defineModel(mg, {
    slug: 'zs',
    name: 'ZS',
    category: 'crossover',
    modelYear: 2026,
    firstSeenAt: '2025-02-10',
    updatedAt: '2026-12-03',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'petrol', displacementCc: 1498, cylinders: 4, powerHp: 106, torqueNm: 141 },
      transmission: { type: 'cvt', drivetrain: 'fwd' },
      performance: { acceleration0to100S: 12.5, topSpeedKmh: 175, fuelConsumptionL100km: 6.9 },
      dimensions: { lengthMm: 4430, widthMm: 1818, heightMm: 1635, wheelbaseMm: 2610, trunkCapacityL: 443, curbWeightKg: 1300 },
      safetyRatings: { israeliSafetyLevel: 6, pollutionGrade: 12 },
    },
    baseEquipment: EQUIPMENT.entry,
    versions: [
      { name: 'Comfort', powertrain: 'petrol', price: 114900 },
      { name: 'Hybrid+ Luxury', powertrain: 'hybrid', price: 134900, previousPrices: [['2026-04-01', 139900]], priceValidFrom: '2026-12-03', specs: { engine: { powerHp: 197, torqueNm: 465 }, transmission: { type: 'automatic', gears: 3 }, performance: { acceleration0to100S: 8.7, fuelConsumptionL100km: 4.8 }, safetyRatings: { pollutionGrade: 4 } }, extraEquipment: { driverAssistance: ['adaptive_cruise', 'blind_spot', 'camera_360'] } },
    ],
  }),
  defineModel(mg, {
    slug: 'mg4',
    name: 'MG4 Electric',
    category: 'hatchback',
    modelYear: 2026,
    firstSeenAt: '2024-05-01',
    updatedAt: '2026-12-03',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'electricity', powerHp: 170, torqueNm: 250, electricMotorCount: 1 },
      transmission: { type: 'single_speed', drivetrain: 'rwd' },
      performance: { acceleration0to100S: 7.7, topSpeedKmh: 160 },
      electric: { batteryCapacityKwh: 51, rangeKm: 350, rangeStandard: 'WLTP', acChargingPowerKw: 6.6, dcChargingPowerKw: 117, dcCharge10to80Min: 39, connectors: ['type2', 'ccs2'] },
      dimensions: { lengthMm: 4287, widthMm: 1836, heightMm: 1504, wheelbaseMm: 2705, trunkCapacityL: 363, curbWeightKg: 1655 },
      safetyRatings: { israeliSafetyLevel: 7, pollutionGrade: 1, euroNcapStars: 5 },
    },
    baseEquipment: EQUIPMENT.ev,
    versions: [
      { name: 'Comfort', powertrain: 'electric', price: 134900, previousPrices: [['2026-01-01', 142900]], priceValidFrom: '2026-12-03' },
      { name: 'Luxury Long Range', powertrain: 'electric', price: 154900, specs: { engine: { powerHp: 245 }, performance: { acceleration0to100S: 6.5 }, electric: { batteryCapacityKwh: 77, rangeKm: 520, acChargingPowerKw: 11, dcChargingPowerKw: 144 } } },
    ],
  }),
  defineModel(mg, {
    slug: 'hs-phev',
    name: 'HS Plug-in Hybrid',
    category: 'suv',
    modelYear: 2026,
    firstSeenAt: '2025-06-01',
    updatedAt: '2026-09-30',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'petrol', displacementCc: 1490, cylinders: 4, powerHp: 272, torqueNm: 480 },
      transmission: { type: 'automatic', gears: 2, drivetrain: 'fwd' },
      performance: { acceleration0to100S: 6.8, topSpeedKmh: 190, fuelConsumptionL100km: 1.4 },
      electric: { batteryCapacityKwh: 24.7, rangeKm: 120, rangeStandard: 'WLTP', acChargingPowerKw: 7, dcChargingPowerKw: 80, connectors: ['type2', 'ccs2'] },
      dimensions: { lengthMm: 4655, widthMm: 1890, heightMm: 1680, wheelbaseMm: 2765, trunkCapacityL: 448 },
      safetyRatings: { israeliSafetyLevel: 7, pollutionGrade: 2 },
    },
    baseEquipment: EQUIPMENT.mid,
    versions: [{ name: 'Luxury', powertrain: 'plug_in_hybrid', price: 174900, extraEquipment: TOP_TRIM_EXTRAS }],
  }),
]
