import type { ExtractedTrim, ManufacturerAdapter } from './adapters/types'
import { slugify } from './normalize'

/** Stable model id: `<manufacturer>-<source id>`. */
export const modelIdFor = (adapter: Pick<ManufacturerAdapter, 'manufacturerId'>, externalId: string) =>
  `${adapter.manufacturerId}-${externalId.startsWith('name:') ? slugify(externalId.slice(5)) : externalId}`

/**
 * Stable trim ids within a model: the slugified trim name, falling back to the source code or position.
 * Names repeated within one model get their source code (or position) appended to stay unique.
 */
export function versionIdsFor(modelId: string, trims: readonly ExtractedTrim[]): string[] {
  const base = trims.map((t, i) => slugify(t.name ?? '') || t.code?.toLowerCase() || String(i + 1))
  return base.map((b, i) => {
    const clash = base.indexOf(b) !== i || base.lastIndexOf(b) !== i
    return `${modelId}-${clash ? `${b}-${trims[i].code?.toLowerCase() ?? i + 1}` : b}`
  })
}
