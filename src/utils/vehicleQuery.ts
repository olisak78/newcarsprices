import type { VehicleModelSummary, VehicleQuery, VehicleSortField } from '../types'

const sortValue: Record<VehicleSortField, (s: VehicleModelSummary) => number | string | null> = {
  price: (s) => s.startingPrice?.amount ?? null,
  name: (s) => `${s.manufacturerName.en} ${s.name}`.toLowerCase(),
  power: (s) => s.keySpecs.powerHp?.max ?? null,
  range: (s) => s.keySpecs.electricRangeKm?.max ?? null,
  firstSeen: (s) => s.firstSeenAt,
}

function compare(a: number | string | null, b: number | string | null): number {
  // Unknown values always sort last, regardless of direction handling below.
  if (a === null) return b === null ? 0 : 1
  if (b === null) return -1
  return typeof a === 'number' && typeof b === 'number' ? a - b : String(a).localeCompare(String(b))
}

/**
 * Filters and sorts model summaries. Used by the mock service; the real backend is expected
 * to implement identical semantics server-side for the same VehicleQuery.
 */
export function applyVehicleQuery(items: readonly VehicleModelSummary[], query: VehicleQuery = {}): VehicleModelSummary[] {
  const search = query.search?.trim().toLowerCase()
  const filtered = items.filter((s) => {
    if (!query.includeDiscontinued && s.status === 'discontinued') return false
    if (query.manufacturerIds?.length && !query.manufacturerIds.includes(s.manufacturerId)) return false
    if (query.categories?.length && (s.category === null || !query.categories.includes(s.category))) return false
    if (query.powertrains?.length && !s.powertrains.some((p) => query.powertrains!.includes(p))) return false
    const price = s.startingPrice?.amount
    if (query.minPrice !== undefined && (price === undefined || price < query.minPrice)) return false
    if (query.maxPrice !== undefined && (price === undefined || price > query.maxPrice)) return false
    if (search) {
      const haystack = [s.name, s.manufacturerName.en, s.manufacturerName.he ?? ''].join(' ').toLowerCase()
      if (!haystack.includes(search)) return false
    }
    return true
  })

  const field = query.sortBy ?? 'name'
  const direction = query.sortDirection === 'desc' ? -1 : 1
  const getValue = sortValue[field]
  return filtered.sort((a, b) => {
    const va = getValue(a)
    const vb = getValue(b)
    if (va === null || vb === null) return compare(va, vb)
    return compare(va, vb) * direction
  })
}
