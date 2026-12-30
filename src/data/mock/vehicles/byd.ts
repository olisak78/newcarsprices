// MOCK DATA — illustrative only, not actual BYD Israel prices or specifications.
import { defineModel, EQUIPMENT, TOP_TRIM_EXTRAS } from '../builders'
import { manufacturerById } from './_shared'

const byd = manufacturerById('byd')

export const bydModels = [
  defineModel(byd, {
    slug: 'dolphin',
    name: 'Dolphin',
    category: 'hatchback',
    modelYear: 2026,
    firstSeenAt: '2024-06-01',
    updatedAt: '2026-12-08',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'electricity', powerHp: 204, torqueNm: 310, electricMotorCount: 1 },
      transmission: { type: 'single_speed', drivetrain: 'fwd' },
      performance: { acceleration0to100S: 7.0, topSpeedKmh: 160 },
      electric: { batteryCapacityKwh: 60.4, rangeKm: 427, rangeStandard: 'WLTP', acChargingPowerKw: 11, dcChargingPowerKw: 88, connectors: ['type2', 'ccs2'] },
      dimensions: { lengthMm: 4290, widthMm: 1770, heightMm: 1570, wheelbaseMm: 2700, trunkCapacityL: 345, curbWeightKg: 1658 },
      safetyRatings: { israeliSafetyLevel: 7, pollutionGrade: 1, euroNcapStars: 5 },
    },
    baseEquipment: EQUIPMENT.ev,
    versions: [
      { name: 'Comfort', powertrain: 'electric', price: 139900, previousPrices: [['2026-01-01', 149900]], priceValidFrom: '2026-12-08' },
      { name: 'Design', powertrain: 'electric', price: 149900, extraEquipment: { comfort: ['sunroof', 'ventilated_seats'] } },
    ],
  }),
  defineModel(byd, {
    slug: 'atto-3',
    name: 'Atto 3',
    category: 'crossover',
    modelYear: 2026,
    firstSeenAt: '2024-06-01',
    updatedAt: '2026-12-08',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'electricity', powerHp: 204, torqueNm: 310, electricMotorCount: 1 },
      transmission: { type: 'single_speed', drivetrain: 'fwd' },
      performance: { acceleration0to100S: 7.3, topSpeedKmh: 160 },
      electric: { batteryCapacityKwh: 60.5, rangeKm: 420, rangeStandard: 'WLTP', acChargingPowerKw: 7, dcChargingPowerKw: 88, connectors: ['type2', 'ccs2'] },
      dimensions: { lengthMm: 4455, widthMm: 1875, heightMm: 1615, wheelbaseMm: 2720, trunkCapacityL: 440, curbWeightKg: 1750 },
      safetyRatings: { israeliSafetyLevel: 7, pollutionGrade: 1, euroNcapStars: 5 },
    },
    baseEquipment: EQUIPMENT.ev,
    versions: [{ name: 'Design', powertrain: 'electric', price: 159900, previousPrices: [['2026-02-01', 164900]], priceValidFrom: '2026-12-08' }],
  }),
  defineModel(byd, {
    slug: 'seal',
    name: 'Seal',
    category: 'sedan',
    modelYear: 2026,
    firstSeenAt: '2024-10-15',
    updatedAt: '2026-11-18',
    baseSpecs: {
      capacity: { seats: 5, doors: 4 },
      engine: { fuel: 'electricity', powerHp: 313, torqueNm: 360, electricMotorCount: 1 },
      transmission: { type: 'single_speed', drivetrain: 'rwd' },
      performance: { acceleration0to100S: 5.9, topSpeedKmh: 180 },
      electric: { batteryCapacityKwh: 82.5, rangeKm: 570, rangeStandard: 'WLTP', acChargingPowerKw: 11, dcChargingPowerKw: 150, dcCharge10to80Min: 37, connectors: ['type2', 'ccs2'] },
      dimensions: { lengthMm: 4800, widthMm: 1875, heightMm: 1460, wheelbaseMm: 2920, trunkCapacityL: 400, curbWeightKg: 2055 },
      safetyRatings: { israeliSafetyLevel: 8, pollutionGrade: 1, euroNcapStars: 5 },
    },
    baseEquipment: EQUIPMENT.ev,
    versions: [
      { name: 'Design RWD', powertrain: 'electric', price: 209900 },
      { name: 'Excellence AWD', powertrain: 'electric', price: 234900, specs: { engine: { powerHp: 530, torqueNm: 670, electricMotorCount: 2 }, transmission: { drivetrain: 'awd' }, performance: { acceleration0to100S: 3.8 }, electric: { rangeKm: 520 } }, extraEquipment: { ...TOP_TRIM_EXTRAS, infotainment: ['hud'] } },
    ],
  }),
  defineModel(byd, {
    slug: 'sealion-7',
    name: 'Sealion 7',
    category: 'suv',
    modelYear: 2027,
    firstSeenAt: '2026-12-18',
    updatedAt: '2026-12-18',
    baseSpecs: {
      capacity: { seats: 5, doors: 5 },
      engine: { fuel: 'electricity', powerHp: 313, electricMotorCount: 1 },
      transmission: { type: 'single_speed', drivetrain: 'rwd' },
      performance: {},
      electric: { batteryCapacityKwh: 82.5, rangeKm: 482, rangeStandard: 'WLTP', connectors: ['type2', 'ccs2'] },
      dimensions: { lengthMm: 4830, widthMm: 1925, heightMm: 1620, wheelbaseMm: 2930 },
      safetyRatings: {},
    },
    baseEquipment: EQUIPMENT.ev,
    versions: [{ name: 'Comfort', powertrain: 'electric', price: 219900 }],
  }),
]
