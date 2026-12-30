import { useCallback } from 'react'
import { manufacturerService } from '../services'
import { useAsync } from './useAsync'

export function useManufacturerDetails(slug: string) {
  const loadManufacturer = useCallback(() => manufacturerService.getBySlug(slug), [slug])
  const loadModels = useCallback(() => manufacturerService.listModels(slug), [slug])
  return { manufacturer: useAsync(loadManufacturer), models: useAsync(loadModels) }
}
