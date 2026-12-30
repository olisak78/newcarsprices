// MOCK DATA — illustrative only, not actual Hyundai Israel prices or specifications.
import { defineModel, EQUIPMENT, TOP_TRIM_EXTRAS } from '../builders'
import { manufacturerById } from './_shared'

const hyundai = manufacturerById('hyundai')

export const hyundaiModels = [
  defineModel(hyundai, {
    slug: 'i10',
    name: 'i10',
    category: 'city_car',
    modelYear: 2026,
    firstSeenAt: '2024-10-01',
    updatedAt: '2026-11-30',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'petrol', displacementCc: 1197, cylinders: 4, powerHp: 79, torqueNm: 117 },
      transmission: { type: 'automatic', gears: 5, drivetrain: 'fwd' },
      performance: { acceleration0to100S: 15.8, topSpeedKmh: 160, fuelConsumptionL100km: 5.6 },
      dimensions: { lengthMm: 3675, widthMm: 1680, heightMm: 1480, wheelbaseMm: 2425, trunkCapacityL: 252, curbWeightKg: 1015 },
      safetyRatings: { israeliSafetyLevel: 4, pollutionGrade: 11 },
    },
    baseEquipment: EQUIPMENT.entry,
    versions: [
      { name: 'Inspire', powertrain: 'petrol', price: 94900, previousPrices: [['2026-02-01', 92900]], priceValidFrom: '2026-11-30' },
      { name: 'Prime', powertrain: 'petrol', price: 102900 },
    ],
  }),
  defineModel(hyundai, {
    slug: 'tucson',
    name: 'Tucson',
    category: 'suv',
    modelYear: 2026,
    firstSeenAt: '2025-01-05',
    updatedAt: '2026-12-22',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'petrol', displacementCc: 1598, cylinders: 4, powerHp: 215, torqueNm: 265 },
      transmission: { type: 'automatic', gears: 6, drivetrain: 'fwd' },
      performance: { acceleration0to100S: 8.0, topSpeedKmh: 193, fuelConsumptionL100km: 5.5 },
      dimensions: { lengthMm: 4510, widthMm: 1865, heightMm: 1650, wheelbaseMm: 2680, groundClearanceMm: 170, trunkCapacityL: 616, curbWeightKg: 1590 },
      safetyRatings: { israeliSafetyLevel: 7, pollutionGrade: 5, euroNcapStars: 5, airbagCount: 7 },
    },
    baseEquipment: EQUIPMENT.mid,
    versions: [
      { name: 'Hybrid Luxury', powertrain: 'hybrid', price: 209900, previousPrices: [['2026-05-15', 214900]], priceValidFrom: '2026-12-22' },
      { name: 'Hybrid Premium', powertrain: 'hybrid', price: 224900, extraEquipment: TOP_TRIM_EXTRAS },
      { name: 'Plug-in Premium', powertrain: 'plug_in_hybrid', price: 249900, specs: { engine: { powerHp: 253 }, transmission: { drivetrain: 'awd' }, electric: { batteryCapacityKwh: 13.8, rangeKm: 62, rangeStandard: 'WLTP', acChargingPowerKw: 7.2, connectors: ['type2'] } }, extraEquipment: TOP_TRIM_EXTRAS },
    ],
  }),
  defineModel(hyundai, {
    slug: 'kona-electric',
    name: 'Kona Electric',
    category: 'crossover',
    modelYear: 2026,
    firstSeenAt: '2025-03-01',
    updatedAt: '2026-12-01',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'electricity', powerHp: 156, torqueNm: 255, electricMotorCount: 1 },
      transmission: { type: 'single_speed', drivetrain: 'fwd' },
      performance: { acceleration0to100S: 9.9, topSpeedKmh: 162, energyConsumptionKwh100km: 14.7 },
      electric: { batteryCapacityKwh: 48.4, rangeKm: 377, rangeStandard: 'WLTP', acChargingPowerKw: 11, dcChargingPowerKw: 100, dcCharge10to80Min: 41, connectors: ['type2', 'ccs2'] },
      dimensions: { lengthMm: 4355, widthMm: 1825, heightMm: 1575, wheelbaseMm: 2660, trunkCapacityL: 466, curbWeightKg: 1680 },
      safetyRatings: { israeliSafetyLevel: 7, pollutionGrade: 1 },
    },
    baseEquipment: EQUIPMENT.ev,
    versions: [
      { name: 'Standard Range', powertrain: 'electric', price: 159900 },
      { name: 'Long Range', powertrain: 'electric', price: 179900, specs: { engine: { powerHp: 218 }, performance: { acceleration0to100S: 7.8 }, electric: { batteryCapacityKwh: 65.4, rangeKm: 514 } } },
    ],
  }),
  defineModel(hyundai, {
    slug: 'ioniq-5',
    name: 'IONIQ 5',
    category: 'crossover',
    modelYear: 2026,
    firstSeenAt: '2024-09-01',
    updatedAt: '2026-12-22',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'electricity', powerHp: 229, torqueNm: 350, electricMotorCount: 1 },
      transmission: { type: 'single_speed', drivetrain: 'rwd' },
      performance: { acceleration0to100S: 7.5, topSpeedKmh: 185, energyConsumptionKwh100km: 17.0 },
      electric: { batteryCapacityKwh: 84, rangeKm: 570, rangeStandard: 'WLTP', acChargingPowerKw: 11, dcChargingPowerKw: 240, dcCharge10to80Min: 18, connectors: ['type2', 'ccs2'] },
      dimensions: { lengthMm: 4655, widthMm: 1890, heightMm: 1605, wheelbaseMm: 3000, trunkCapacityL: 527, curbWeightKg: 2040 },
      safetyRatings: { israeliSafetyLevel: 8, pollutionGrade: 1, euroNcapStars: 5 },
    },
    baseEquipment: { ...EQUIPMENT.ev, comfort: ['keyless', 'dual_climate', 'heat_pump', 'v2l'] },
    versions: [
      { name: 'Inspire', powertrain: 'electric', price: 219900, previousPrices: [['2026-01-10', 234900]], priceValidFrom: '2026-12-22' },
      { name: 'Prestige AWD', powertrain: 'electric', price: 254900, specs: { engine: { powerHp: 325, torqueNm: 605, electricMotorCount: 2 }, transmission: { drivetrain: 'awd' }, performance: { acceleration0to100S: 5.3 }, electric: { rangeKm: 520 } }, extraEquipment: { ...TOP_TRIM_EXTRAS, infotainment: ['hud', 'premium_audio'] } },
    ],
  }),
]
