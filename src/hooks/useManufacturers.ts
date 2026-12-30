import { manufacturerService } from '../services'
import { useAsync } from './useAsync'

export const useManufacturers = () => useAsync(manufacturerService.list)
