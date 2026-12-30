// MOCK DATA — illustrative only, not actual Kia Israel prices or specifications.
import { defineModel, EQUIPMENT, TOP_TRIM_EXTRAS } from '../builders'
import { manufacturerById } from './_shared'

const kia = manufacturerById('kia')

export const kiaModels = [
  defineModel(kia, {
    slug: 'picanto',
    name: 'Picanto',
    category: 'city_car',
    modelYear: 2026,
    firstSeenAt: '2024-08-01',
    updatedAt: '2026-10-20',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'petrol', displacementCc: 1197, cylinders: 4, powerHp: 84, torqueNm: 118 },
      transmission: { type: 'automatic', gears: 5, drivetrain: 'fwd' },
      performance: { acceleration0to100S: 13.7, topSpeedKmh: 167, fuelConsumptionL100km: 5.5 },
      dimensions: { lengthMm: 3595, widthMm: 1595, heightMm: 1485, wheelbaseMm: 2400, trunkCapacityL: 255, curbWeightKg: 995 },
      safetyRatings: { israeliSafetyLevel: 3, pollutionGrade: 11 },
    },
    baseEquipment: EQUIPMENT.entry,
    versions: [
      { name: 'LX', powertrain: 'petrol', price: 92900 },
      { name: 'GT-Line', powertrain: 'petrol', price: 104900 },
    ],
  }),
  defineModel(kia, {
    slug: 'niro',
    name: 'Niro',
    category: 'crossover',
    modelYear: 2026,
    firstSeenAt: '2024-11-15',
    updatedAt: '2026-12-15',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'petrol', displacementCc: 1580, cylinders: 4, powerHp: 141, torqueNm: 265 },
      transmission: { type: 'dct', gears: 6, drivetrain: 'fwd' },
      performance: { acceleration0to100S: 10.8, topSpeedKmh: 165, fuelConsumptionL100km: 4.4 },
      dimensions: { lengthMm: 4420, widthMm: 1825, heightMm: 1545, wheelbaseMm: 2720, trunkCapacityL: 451, curbWeightKg: 1474 },
      safetyRatings: { israeliSafetyLevel: 7, pollutionGrade: 3, euroNcapStars: 4 },
    },
    baseEquipment: EQUIPMENT.mid,
    versions: [
      { name: 'Hybrid EX', powertrain: 'hybrid', price: 164900, previousPrices: [['2026-03-01', 159900]], priceValidFrom: '2026-12-15' },
      { name: 'EV Premium', powertrain: 'electric', price: 199900, specs: { engine: { fuel: 'electricity', displacementCc: null, cylinders: null, powerHp: 204, torqueNm: 255, electricMotorCount: 1 }, transmission: { type: 'single_speed', gears: null }, performance: { acceleration0to100S: 7.8, fuelConsumptionL100km: null, energyConsumptionKwh100km: 16.2 }, electric: { batteryCapacityKwh: 64.8, rangeKm: 460, rangeStandard: 'WLTP', acChargingPowerKw: 11, dcChargingPowerKw: 80, dcCharge10to80Min: 45, connectors: ['type2', 'ccs2'] }, safetyRatings: { pollutionGrade: 1 } }, extraEquipment: TOP_TRIM_EXTRAS },
    ],
  }),
  defineModel(kia, {
    slug: 'sportage',
    name: 'Sportage',
    category: 'suv',
    modelYear: 2026,
    firstSeenAt: '2025-02-20',
    updatedAt: '2026-12-15',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'petrol', displacementCc: 1598, cylinders: 4, powerHp: 150, torqueNm: 250 },
      transmission: { type: 'dct', gears: 7, drivetrain: 'fwd' },
      performance: { acceleration0to100S: 10.3, topSpeedKmh: 190, fuelConsumptionL100km: 7.0 },
      dimensions: { lengthMm: 4515, widthMm: 1865, heightMm: 1650, wheelbaseMm: 2680, groundClearanceMm: 170, trunkCapacityL: 591, curbWeightKg: 1550 },
      safetyRatings: { israeliSafetyLevel: 7, pollutionGrade: 13, euroNcapStars: 5 },
    },
    baseEquipment: EQUIPMENT.mid,
    versions: [
      { name: 'LX', powertrain: 'petrol', price: 179900 },
      { name: 'Hybrid EX', powertrain: 'hybrid', price: 204900, specs: { engine: { powerHp: 230, torqueNm: 350 }, transmission: { type: 'automatic', gears: 6 }, performance: { acceleration0to100S: 8.0, fuelConsumptionL100km: 5.6 }, safetyRatings: { pollutionGrade: 5 } } },
      { name: 'Hybrid GT-Line', powertrain: 'hybrid', price: 222900, previousPrices: [['2026-06-01', 219900]], priceValidFrom: '2026-12-15', specs: { engine: { powerHp: 230, torqueNm: 350 }, transmission: { type: 'automatic', gears: 6 }, performance: { acceleration0to100S: 8.0, fuelConsumptionL100km: 5.6 }, safetyRatings: { pollutionGrade: 5 } }, extraEquipment: TOP_TRIM_EXTRAS },
    ],
  }),
  defineModel(kia, {
    slug: 'ev3',
    name: 'EV3',
    category: 'crossover',
    modelYear: 2027,
    firstSeenAt: '2026-12-05',
    updatedAt: '2026-12-05',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'electricity', powerHp: 204, torqueNm: 283, electricMotorCount: 1 },
      transmission: { type: 'single_speed', drivetrain: 'fwd' },
      performance: { acceleration0to100S: 7.5, topSpeedKmh: 170 },
      electric: { batteryCapacityKwh: 58.3, rangeKm: 436, rangeStandard: 'WLTP', dcChargingPowerKw: 101, dcCharge10to80Min: 29, connectors: ['type2', 'ccs2'] },
      dimensions: { lengthMm: 4300, widthMm: 1850, heightMm: 1560, wheelbaseMm: 2680, trunkCapacityL: 460 },
      safetyRatings: {},
    },
    baseEquipment: EQUIPMENT.ev,
    versions: [
      { name: 'Earth', powertrain: 'electric', price: 169900 },
      { name: 'GT-Line Long Range', powertrain: 'electric', price: 189900, specs: { electric: { batteryCapacityKwh: 81.4, rangeKm: 605 } }, extraEquipment: TOP_TRIM_EXTRAS },
    ],
  }),
  defineModel(kia, {
    slug: 'ev6',
    name: 'EV6',
    category: 'crossover',
    modelYear: 2026,
    firstSeenAt: '2024-07-01',
    updatedAt: '2026-08-14',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'electricity', powerHp: 229, torqueNm: 350, electricMotorCount: 1 },
      transmission: { type: 'single_speed', drivetrain: 'rwd' },
      performance: { acceleration0to100S: 7.3, topSpeedKmh: 185 },
      electric: { batteryCapacityKwh: 84, rangeKm: 582, rangeStandard: 'WLTP', acChargingPowerKw: 11, dcChargingPowerKw: 258, dcCharge10to80Min: 18, connectors: ['type2', 'ccs2'] },
      dimensions: { lengthMm: 4695, widthMm: 1890, heightMm: 1550, wheelbaseMm: 2900, trunkCapacityL: 490, curbWeightKg: 2000 },
      safetyRatings: { israeliSafetyLevel: 8, pollutionGrade: 1, euroNcapStars: 5 },
    },
    baseEquipment: EQUIPMENT.ev,
    versions: [{ name: 'Earth', powertrain: 'electric', price: 239900 }],
  }),
]
