import type { NumericRange } from '../types'

/** Builds a min/max range from possibly-missing values; null when no value is known. */
export function rangeOf(values: ReadonlyArray<number | null | undefined>): NumericRange | null {
  const known = values.filter((v): v is number => typeof v === 'number' && Number.isFinite(v))
  if (known.length === 0) return null
  return { min: Math.min(...known), max: Math.max(...known) }
}

export const uniqueValues = <T>(values: readonly T[]): T[] => [...new Set(values)]
