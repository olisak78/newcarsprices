/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** "local" (default; "mock" is an alias) or "api". */
  readonly VITE_DATA_SOURCE?: string
  /** Base URL of the backend API, e.g. "https://api.example.co.il/v1". Defaults to "/api". */
  readonly VITE_API_BASE_URL?: string
  /** Simulated latency for local services in ms. Defaults to 250. */
  readonly VITE_LOCAL_LATENCY_MS?: string
  /** Legacy alias of VITE_LOCAL_LATENCY_MS. */
  readonly VITE_MOCK_LATENCY_MS?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
