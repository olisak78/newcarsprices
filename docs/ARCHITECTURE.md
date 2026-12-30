# Architecture

Frontend for an Israeli new-car market intelligence platform. The backend does not exist yet;
the frontend runs on mock data behind a service layer designed to be swapped for a real API.

## Layers

```
UI (pages/, components/)          ← never imports data/mock
  │ hooks (useMarketSummary, …)   ← useAsync + a service call
  ▼
services/index.ts                 ← the single mock/API switch (VITE_DATA_SOURCE)
  ├─ */mock*Service.ts  → services/mockRepository.ts → data/mock/
  └─ */http*Service.ts  → services/api/httpClient.ts → backend
  ▲
types/                            ← shared domain model (backend-ready)
utils/                            ← pure domain logic (summaries, price changes, querying, formatting)
```

Rules:

- Components get data **only** through hooks and services, never from `data/mock` directly.
- Business logic (aggregation, price-change detection, filtering, sorting) lives in `utils/`, not in components.
  The mock services use the same functions the backend is expected to mirror.
- All mock records carry `provenance.origin = 'mock'`, and the UI shows a banner while `VITE_DATA_SOURCE=mock`.

## Folder map

| Path | Purpose |
|---|---|
| `src/types/` | Domain model: `Manufacturer`, `VehicleModel` → `VehicleVersion` → `VehicleSpecifications`, `VehiclePrice`, `PriceHistoryEntry`, `DataProvenance`, `DataCollectionStatus/Log`, `Notification`, `MarketSummary` |
| `src/data/mock/` | Mock catalogue (one file per manufacturer, mirroring future adapters), monitoring mocks, builders |
| `src/services/` | Contracts (`contracts.ts`), mock and HTTP implementations, endpoint map, HTTP client, `ApiError` |
| `src/hooks/` | `useAsync` (loading/error/reload with stale-response protection), data hooks, `useLocale`, `useTheme` |
| `src/context/` | Theme (light/dark/system) and locale (en/he, LTR/RTL, typed `t()`, `plural()`, Intl formatters) |
| `src/i18n/` | Typed message catalogues. `he.ts` must define every key in `en.ts` (enforced by the compiler) |
| `src/app/` | Router, route paths, navigation config |
| `src/components/` | `layout/`, `common/` (cards, badges, states, images), `dashboard/`, and later `manufacturers/`, `vehicles/`, `comparison/`, `monitoring/` |
| `src/pages/` | Route-level components |

## Domain model highlights

- **Model vs version.** A `VehicleModel` (e.g. CX-5) has several `VehicleVersion`s (trims). Each version has its own
  `price`, `powertrain` and full `specifications`, because Israeli trims often differ in engine, safety level and equipment.
- **Normalized units.** HP, Nm, mm, L, kg, km/h, kWh, kW, and ILS as whole shekels. Adapters convert before publishing.
- **Missing data stays missing.** Spec fields are optional or nullable, and the UI shows "Not available" instead of guessing.
- **Provenance everywhere.** `DataProvenance` records origin (automatic/manual/mock), source URL, extraction status,
  and the last extraction and verification dates.
- **Price history.** `PriceHistoryEntry` is append-only per version. `PriceChange` is derived from consecutive entries.
- **Equipment codes.** `EquipmentItem.code` is a normalized cross-manufacturer key (e.g. `aeb`, `adaptive_cruise`)
  so comparisons can line up features from different manufacturers.
- **Israeli specifics.** `SafetyRatings.israeliSafetyLevel` (0–8) and `pollutionGrade` (1–15).

## Expected backend API

All responses are JSON. Errors use `{ "status": number, "code": string, "message": string }`.
Paths are relative to `VITE_API_BASE_URL`. The source of truth is `src/services/api/endpoints.ts`.

| Method & path | Response type | Notes |
|---|---|---|
| `GET /market/summary` | `MarketSummary` | Dashboard aggregates computed server-side |
| `GET /manufacturers` | `ManufacturerSummary[]` | Active manufacturers with counts, categories, starting price and collection status |
| `GET /manufacturers/:slug` | `ManufacturerSummary` | 404 if unknown |
| `GET /manufacturers/:slug/models` | `VehicleModelSummary[]` | |
| `GET /vehicles` | `VehicleModelSummary[]` | Query: `search`, `manufacturer`*, `category`*, `powertrain`*, `minPrice`, `maxPrice`, `includeDiscontinued`, `sortBy` (`price`/`name`/`power`/`range`/`firstSeen`), `sortDirection`. *Repeatable. Semantics match `utils/vehicleQuery.ts` |
| `GET /vehicles/:id` | `VehicleModel` | Full model with versions and specifications |
| `GET /vehicles/:id/price-history` | `VehiclePriceHistory` | |
| `GET /monitoring/collection-status` | `DataCollectionStatus[]` | Admin |
| `GET /monitoring/logs` | `DataCollectionLog[]` | Admin; includes validation issues and whether the run was published |
| `GET /monitoring/notifications` | `Notification[]` | Admin |

Manual editing endpoints (create/update manufacturer, model, version and price; image upload; mark verified;
disable a model) will be specified in Phase 4. `httpClient` already exposes `post`/`put`/`patch`.

## Switching to the real backend

1. Implement the endpoints above.
2. Set `VITE_DATA_SOURCE=api` and `VITE_API_BASE_URL=…` (see `.env.example`).
3. Optionally, remove the mock services from the registry in `src/services/index.ts` so they are not bundled.

## Roadmap

- [x] Phase 1: architecture, routing, layout, theming, i18n/RTL, types, mock data, service layer
- [x] Dashboard
- [ ] Phase 2: manufacturers list and details, vehicles list and details, search, sort and filter
- [ ] Phase 3: comparison
- [ ] Phase 4: monitoring, notifications, manual editing UI
- [ ] Phase 5: finalize API contracts with the backend
