// COLLECTED DATA — real information written by the local collector (`npm run collect -- <manufacturer>`).
// Every *.json snapshot in this folder is picked up automatically.
import type { CollectedManufacturerSnapshot } from '../../types'

const files = import.meta.glob<unknown>('./*.json', { eager: true, import: 'default' })

function isSnapshot(value: unknown): value is CollectedManufacturerSnapshot {
  return typeof value === 'object' && value !== null && (value as { schemaVersion?: unknown }).schemaVersion === 1
}

export const collectedSnapshots: CollectedManufacturerSnapshot[] = Object.entries(files).flatMap(([path, value]) => {
  if (isSnapshot(value)) return [value]
  console.warn(`Ignoring collected data file with unsupported schema: ${path}`)
  return []
})
