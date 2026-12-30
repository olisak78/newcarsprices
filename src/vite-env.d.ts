/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** "mock" (default) or "api". */
  readonly VITE_DATA_SOURCE?: string
  /** Base URL of the backend API, e.g. "https://api.example.co.il/v1". Defaults to "/api". */
  readonly VITE_API_BASE_URL?: string
  /** Simulated latency for mock services in ms. Defaults to 350. */
  readonly VITE_MOCK_LATENCY_MS?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
