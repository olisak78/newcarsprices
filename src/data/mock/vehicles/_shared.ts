import type { Manufacturer } from '../../../types'
import { mockManufacturers } from '../manufacturers'

export function manufacturerById(id: string): Manufacturer {
  const found = mockManufacturers.find((m) => m.id === id)
  if (!found) throw new Error(`Unknown mock manufacturer: ${id}`)
  return found
}
