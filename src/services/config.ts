/**
 * - local: bundled data (real collected snapshots + mock data), no backend required. Default.
 * - api:   HTTP services against VITE_API_BASE_URL.
 * "mock" is accepted as a legacy alias of "local".
 */
export type DataSourceMode = 'local' | 'api'

export const serviceConfig = {
  mode: (import.meta.env.VITE_DATA_SOURCE === 'api' ? 'api' : 'local') as DataSourceMode,
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? '/api',
  localLatencyMs: Number(import.meta.env.VITE_LOCAL_LATENCY_MS ?? import.meta.env.VITE_MOCK_LATENCY_MS ?? 250),
}
