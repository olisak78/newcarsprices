/** Central route paths. Build links with these helpers instead of string literals. */
export const paths = {
  dashboard: () => '/',
  manufacturers: () => '/manufacturers',
  manufacturer: (slug: string) => `/manufacturers/${encodeURIComponent(slug)}`,
  vehicles: () => '/vehicles',
  vehicle: (id: string) => `/vehicles/${encodeURIComponent(id)}`,
  compare: () => '/compare',
  monitoring: () => '/admin/monitoring',
  settings: () => '/settings',
} as const
