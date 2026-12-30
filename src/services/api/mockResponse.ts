import { serviceConfig } from '../config'

/**
 * Resolves a mock value after simulated latency. Values are deep-cloned so that UI code
 * can never mutate the shared mock dataset — matching the semantics of a real network response.
 */
export function mockResponse<T>(value: T): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(structuredClone(value)), serviceConfig.mockLatencyMs)
  })
}
