/**
 * Local data collector CLI — the seed of the future backend collection service.
 *
 *   npm run collect -- mazda
 *
 * Fetches the manufacturer's official site (respecting robots.txt and rate limits), validates the
 * result, and writes src/data/collected/<manufacturer>.json, which the frontend uses instead of
 * mock data for that manufacturer.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { CollectedManufacturerSnapshot } from '../src/types'
import { adapters } from './adapters'
import { fetchHtml } from './http'
import { buildFailedSnapshot, buildSnapshot, modelIdFor } from './snapshot'
import { dedupe, validate } from './validate'

const OUTPUT_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data', 'collected')

function readPrevious(path: string): CollectedManufacturerSnapshot | null {
  if (!existsSync(path)) return null
  const parsed = JSON.parse(readFileSync(path, 'utf8')) as CollectedManufacturerSnapshot
  if (parsed.schemaVersion !== 1) throw new Error(`Unsupported snapshot schema in ${path}`)
  return parsed
}

function write(path: string, snapshot: CollectedManufacturerSnapshot) {
  writeFileSync(path, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8')
}

async function collect(manufacturerId: string): Promise<boolean> {
  const adapter = adapters[manufacturerId]
  if (!adapter) {
    console.error(`No adapter for "${manufacturerId}". Available: ${Object.keys(adapters).join(', ')}`)
    return false
  }
  const outputPath = join(OUTPUT_DIR, `${manufacturerId}.json`)
  const previous = readPrevious(outputPath)
  const startedAt = new Date().toISOString()
  const runId = `${adapter.adapterId}-${startedAt.replace(/[-:.]/g, '')}`

  try {
    const result = await adapter.collect({ fetchHtml })
    const { models, issues: dedupeIssues } = dedupe(result.models)
    const issues = [...result.issues, ...dedupeIssues, ...validate(models, previous, (id) => modelIdFor(adapter, id))]
    const snapshot = buildSnapshot({
      adapter,
      sourceUrl: result.sourceUrl,
      extracted: models,
      issues,
      previous,
      startedAt,
      finishedAt: new Date().toISOString(),
      runId,
    })
    write(outputPath, snapshot)

    const run = snapshot.lastRun
    console.log(`${adapter.adapterId}: ${run.published ? 'published' : 'NOT published (validation failed)'}`)
    console.log(`  cards found: ${result.models.length}, unique models: ${models.length}`)
    console.log(`  changes: ${JSON.stringify(run.changes)}`)
    for (const issue of issues) console.log(`  [${issue.severity}] ${issue.code}: ${issue.message}`)
    for (const m of snapshot.models) {
      const p = m.listedStartingPrice
      const fee = p?.additionalCosts.find((c) => c.kind === 'licensing_fee')?.amount.amount
      console.log(`  - ${m.name}: ${p ? `₪${p.listPrice.amount}` : 'no price'}${fee ? ` + fee ₪${fee}` : ''} (${m.status})`)
    }
    return run.published
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    console.error(`${adapter.adapterId}: run failed — ${message}`)
    if (previous) {
      write(outputPath, buildFailedSnapshot(previous, { adapter, startedAt, finishedAt: new Date().toISOString(), runId }, message))
      console.error('  Previous published data was kept; failure recorded in the snapshot.')
    }
    return false
  }
}

const targets = process.argv.slice(2)
if (targets.length === 0) {
  console.error('Usage: npm run collect -- <manufacturer> [...]')
  process.exit(1)
}
let ok = true
for (const target of targets) ok = (await collect(target)) && ok
process.exit(ok ? 0 : 1)
