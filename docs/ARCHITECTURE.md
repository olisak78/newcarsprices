# Architecture

Frontend for an Israeli new-car market intelligence platform. The backend does not exist yet.
The frontend runs on **bundled local data** behind a service layer designed to be swapped for a real API.
That local data is real collected data for manufacturers that have been rolled out
and mock data for everyone else.
Real data is currently live for **Mazda**, **Toyota** and **Hyundai**.

## Layers

```
UI (pages/, components/)          ← never imports data/mock
  │ hooks (useMarketSummary, …)   ← useAsync + a service call
  ▼
services/index.ts                 ← the single local/API switch (VITE_DATA_SOURCE)
  ├─ */local*Service.ts → services/localRepository.ts → data/catalog.ts ─┬─ data/collected/*.json (real)
  │                                                                       └─ data/mock/ (mock)
  └─ */http*Service.ts  → services/api/httpClient.ts → backend
  ▲
types/                            ← shared domain model (backend-ready)
utils/                            ← pure domain logic (summaries, price changes, querying, formatting)
```

Rules:

- Components get data **only** through hooks and services, never from `data/` directly.
- `data/catalog.ts` is the only consumer of `data/mock` and `data/collected`. When a collected snapshot exists
  for a manufacturer, it replaces that manufacturer's mock models, price history and collection status.
- Business logic (aggregation, price-change detection, filtering, sorting) lives in `utils/`, not in components.
  The mock services use the same functions the backend is expected to mirror.
- Every record carries `provenance.origin` (`automatic` / `manual` / `mock`). The UI shows a data-origin badge on
  manufacturers and models, plus banners naming which manufacturers are real.

## Folder map

| Path | Purpose |
|---|---|
| `src/types/` | Domain model: `Manufacturer`, `VehicleModel` → `VehicleVersion` → `VehicleSpecifications`, `VehiclePrice`, `PriceHistoryEntry`, `DataProvenance`, `DataCollectionStatus/Log`, `Notification`, `MarketSummary` |
| `src/data/mock/` | Mock catalogue (one file per manufacturer), monitoring mocks, builders |
| `src/data/collected/` | Real snapshots written by the collector (`<manufacturer>.json`, auto-discovered) |
| `src/data/catalog.ts` | Merges collected and mock data per manufacturer |
| `collector/` | Node collector: adapters, polite HTTP, robots.txt, XPath, validation, snapshot pipeline |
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
- **Trims.** When a source publishes trim levels (Hyundai), each becomes a `VehicleVersion` with its own price,
  fee and price history. Trim ids are stable (`<model>-<trim slug>`, with the source code appended when names
  repeat). Trims that disappear are kept with `isAvailable: false`. `VehicleVersion.powertrain` is nullable,
  because sources rarely state it per trim. Price history is then recorded per trim, not for the headline price.
- **Listing prices.** When a source only publishes a model-level "starting from" price (as Mazda's listing page does),
  it is stored in `VehicleModel.listedStartingPrice`, with no invented trims. Trim prices take precedence once collected.
  Published extras (licensing fee) are `additionalCosts`, and promo text ("online discount") is `conditions`.
- **Unknown stays unknown.** `category` is nullable. Powertrains come from trims or, when a listing shows them
  (Toyota), from `listedPowertrains`. A model with neither (Mazda) is not counted in the powertrain breakdown.
- **Totals.** `VehicleModelSummary.startingPriceTotal` is the starting price plus published additional costs.
- **Price history.** `PriceHistoryEntry` is append-only per version, or per model for listing prices.
  `PriceChange` is derived from consecutive entries.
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

## Real data collection (collector/)

```bash
npm run collect:mazda          # or: npm run collect -- mazda
npm run collect:toyota
npm run collect:hyundai
npm run collect:all            # every registered adapter
```

| Adapter | Source | Collected fields |
|---|---|---|
| `mazda-il` | https://mazda.co.il/models (server-rendered HTML) | name, image, starting price, licensing fee, promo text, model page |
| `toyota-il` | https://www.toyota.co.il/new-cars. Cards are either in the page (server-injected) or fetched via the page's own model-filter request to `dxp-webcarconfig.toyota-europe.com` (client-injected); both forms are handled | name, image, starting price, licensing fee, published total (cross-checked), powertrain badge, model page |
| `hyundai-il` | https://www.hyundaimotors.co.il/prices/ (server-rendered) | name, image, starting price, model page, and **trim levels**: name, configuration code, price, licensing fee, published total (cross-checked). Financing and leasing columns are ignored. Powertrain only when the model name states it (Hybrid/PHEV/Electric) |

Pipeline for one run:

1. **Fetch.** `collector/http.ts` checks robots.txt, identifies itself honestly, throttles requests (≥2 s per host),
   applies a timeout and retries only on 5xx/429.
2. **Extract.** The manufacturer adapter (`collector/adapters/<id>.ts`) parses HTML with jsdom and XPath.
   Selectors are generalized from the reference XPaths so they work per card, and price lines are matched by their
   Hebrew labels, not by position. Invisible bidi marks (U+200F) are stripped before parsing numbers.
   - Mazda: cards are rendered twice, so they are deduplicated by Mazda's model id.
   - Toyota: the page is served in two forms. If the cards are in the HTML, they are used directly. Otherwise the
     adapter reads the injection request (URL, method) from `<toyota-inject-nc data-component="modelfilter">`,
     follows it only to Toyota-owned hosts, and parses the returned fragment. robots.txt is checked on each host.
   - Hyundai: one section per model with a trim table. Columns are located by their header text, not by position.
     A missing expected column is a critical structure change.
3. **Validate.** `collector/validate.ts` checks for no cards or a large drop in model count (structure changed),
   missing names, missing prices, prices outside ₪40k–₪3M, more than a 35% price change between runs,
   conflicting duplicates, a published total that doesn't equal price + fee, and unrecognized powertrain labels
   (warning). Price checks (`collector/priceChecks.ts`) apply to headline prices and to every trim. For models with
   trims, a headline "starting from" that differs from the cheapest trim is a warning.
4. **Publish or hold.** If there are no critical issues, the snapshot is updated: new, removed (marked
   `discontinued`) and changed models are detected, and price history is appended. If there are critical
   issues, the previous published data is kept and only the run log and status are updated
   (`needs_attention`). Fetch failures are recorded as `failed`.
5. **Write.** The result goes to `src/data/collected/<id>.json` (`CollectedManufacturerSnapshot`).
   Re-running with no changes on the site is a no-op apart from timestamps.

Models from a manufacturer's first run form the **baseline**. They were already on sale, so they are not listed as
"recently added". Images are referenced from the manufacturer's CDN (`api.mazda.co.il`), not copied.

Adding the next manufacturer:

1. Write an adapter in `collector/adapters/` and register it in `collector/adapters/index.ts`.
2. Run the collector.

No frontend change is needed.

## Switching to the real backend

1. Implement the endpoints above.
2. Set `VITE_DATA_SOURCE=api` and `VITE_API_BASE_URL=…` (see `.env.example`).
3. Move `collector/` into the backend as its collection service. Its adapters, validation and snapshot logic are
   backend code already; only the storage (JSON file → database) changes.
4. Optionally, remove the local services from the registry in `src/services/index.ts` so they are not bundled.

## Roadmap

- [x] Phase 1: architecture, routing, layout, theming, i18n/RTL, types, mock data, service layer
- [x] Dashboard
- [x] Real data: Mazda listing (name, image, starting price, licensing fee, promo conditions)
- [x] Real data: Toyota listing (name, image, starting price, licensing fee, total, powertrain)
- [x] Real data: Hyundai price list with trim levels (price, licensing fee, total per trim)
- [ ] Load the bundled catalogue lazily (collected snapshots now push the bundle past Vite's 500 kB warning)
- [x] Manufacturer details page
- [ ] Phase 2: manufacturers list and details, vehicles list and details, search, sort and filter
- [ ] Phase 3: comparison
- [ ] Phase 4: monitoring, notifications, manual editing UI
- [ ] Phase 5: finalize API contracts with the backend
