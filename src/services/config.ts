export type DataSourceMode = 'mock' | 'api'

export const serviceConfig = {
  mode: (import.meta.env.VITE_DATA_SOURCE === 'api' ? 'api' : 'mock') as DataSourceMode,
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? '/api',
  mockLatencyMs: Number(import.meta.env.VITE_MOCK_LATENCY_MS ?? 350),
}
