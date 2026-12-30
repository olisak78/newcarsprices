/**
 * Expected backend REST contract. See docs/ARCHITECTURE.md for request/response shapes.
 * Every path is relative to `serviceConfig.apiBaseUrl`.
 */
const seg = encodeURIComponent

export const endpoints = {
  manufacturers: () => '/manufacturers',
  manufacturer: (slug: string) => `/manufacturers/${seg(slug)}`,
  manufacturerModels: (slug: string) => `/manufacturers/${seg(slug)}/models`,
  vehicles: () => '/vehicles',
  vehicle: (id: string) => `/vehicles/${seg(id)}`,
  vehiclePriceHistory: (id: string) => `/vehicles/${seg(id)}/price-history`,
  marketSummary: () => '/market/summary',
  collectionStatus: () => '/monitoring/collection-status',
  collectionLogs: () => '/monitoring/logs',
  notifications: () => '/monitoring/notifications',
} as const
