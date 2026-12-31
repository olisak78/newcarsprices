import { isAllowedByRobots } from './robots'

/** Identifies the collector honestly; contains no personal details. */
export const USER_AGENT_TOKEN = 'NewCarsPricesCollector'
const USER_AGENT = `Mozilla/5.0 (compatible; ${USER_AGENT_TOKEN}/0.1)`

const MIN_INTERVAL_MS = 2000
const TIMEOUT_MS = 20000
const MAX_ATTEMPTS = 3

export class CollectorHttpError extends Error {
  readonly kind: 'robots_disallowed' | 'unreachable' | 'http_status' | 'unexpected_content'
  readonly status: number | null

  constructor(kind: CollectorHttpError['kind'], message: string, status: number | null = null) {
    super(message)
    this.name = 'CollectorHttpError'
    this.kind = kind
    this.status = status
  }
}

const robotsCache = new Map<string, string>()
const lastRequestAt = new Map<string, number>()
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

/** Waits so that consecutive requests to the same host are at least MIN_INTERVAL_MS apart. */
async function throttle(host: string) {
  const wait = (lastRequestAt.get(host) ?? 0) + MIN_INTERVAL_MS - Date.now()
  if (wait > 0) await sleep(wait)
  lastRequestAt.set(host, Date.now())
}

interface RequestOptions {
  method?: 'GET' | 'POST'
  body?: string
  accept?: string
}

async function rawRequest(url: URL, { method = 'GET', body, accept = 'text/html,application/xhtml+xml,text/plain;q=0.9' }: RequestOptions = {}): Promise<Response> {
  let lastError: unknown
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    await throttle(url.host)
    try {
      const response = await fetch(url, {
        method,
        body: method === 'POST' ? (body ?? '') : undefined,
        headers: { 'User-Agent': USER_AGENT, Accept: accept },
        signal: AbortSignal.timeout(TIMEOUT_MS),
        redirect: 'follow',
      })
      // Retry only on server errors / rate limiting; client errors are final.
      if (response.status < 500 && response.status !== 429) return response
      lastError = new CollectorHttpError('http_status', `HTTP ${response.status} from ${url}`, response.status)
    } catch (error) {
      lastError = error
    }
    if (attempt < MAX_ATTEMPTS) await sleep(MIN_INTERVAL_MS * attempt * 2)
  }
  if (lastError instanceof CollectorHttpError) throw lastError
  throw new CollectorHttpError('unreachable', `Could not reach ${url}: ${String(lastError)}`)
}

async function robotsFor(url: URL): Promise<string> {
  const cached = robotsCache.get(url.origin)
  if (cached !== undefined) return cached
  const response = await rawRequest(new URL('/robots.txt', url.origin), { accept: 'text/plain' })
  // A missing robots.txt (4xx) means no restrictions; anything else unexpected is treated as unrestricted text.
  const text = response.ok ? await response.text() : ''
  robotsCache.set(url.origin, text)
  return text
}

/**
 * Fetches an HTML document or fragment after checking the target host's robots.txt, with throttling,
 * timeout and retries. POST is only for public endpoints a page itself calls to render its content.
 */
export async function fetchHtml(urlString: string, options: Pick<RequestOptions, 'method' | 'body'> = {}): Promise<string> {
  const url = new URL(urlString)
  if (url.protocol !== 'https:') throw new CollectorHttpError('unexpected_content', `Refusing non-HTTPS URL ${url}`)
  const robots = await robotsFor(url)
  if (!isAllowedByRobots(robots, USER_AGENT_TOKEN, url.pathname + url.search)) {
    throw new CollectorHttpError('robots_disallowed', `robots.txt disallows ${url.pathname}`)
  }
  const response = await rawRequest(url, options)
  if (!response.ok) throw new CollectorHttpError('http_status', `HTTP ${response.status} from ${url}`, response.status)
  const type = response.headers.get('content-type') ?? ''
  if (!type.includes('html')) throw new CollectorHttpError('unexpected_content', `Expected HTML, got "${type}"`)
  return response.text()
}
