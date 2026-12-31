import { hyundaiAdapter } from './hyundai'
import { mazdaAdapter } from './mazda'
import { toyotaAdapter } from './toyota'
import type { ManufacturerAdapter } from './types'

/** Registered adapters. Add one entry per manufacturer as real collection is rolled out. */
export const adapters: Record<string, ManufacturerAdapter> = {
  mazda: mazdaAdapter,
  toyota: toyotaAdapter,
  hyundai: hyundaiAdapter,
}
