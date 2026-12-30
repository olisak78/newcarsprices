import { serviceConfig } from '../config'

/**
 * Resolves a locally bundled value after simulated latency. Values are deep-cloned so that UI code
 * can never mutate the shared local dataset — matching the semantics of a real network response.
 */
export function localResponse<T>(value: T): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(structuredClone(value)), serviceConfig.localLatencyMs)
  })
}
