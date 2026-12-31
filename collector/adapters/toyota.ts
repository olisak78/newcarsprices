import type { Powertrain, ValidationIssue } from '../../src/types'
import { parseIlsAmount, resolveImageUrl } from '../normalize'
import { parseHtml, type HtmlDocument } from '../xpath'
import type { ExtractedListingModel, ManufacturerAdapter } from './types'

const LISTING_URL = 'https://www.toyota.co.il/new-cars'

/**
 * The new-cars page is served in one of two forms:
 *  - server-injected: the model cards are already in the HTML;
 *  - client-injected: a <toyota-inject-nc data-component="modelfilter"> placeholder describes the request
 *    (data-injectiondata) the browser makes to Toyota Europe's public configurator service, which returns
 *    the cards as an HTML fragment.
 * We use the cards when present, otherwise make the same request the page would, so an endpoint
 * change on Toyota's side is followed.
 */
const INJECTION_XPATH = '//toyota-inject-nc[@data-component="modelfilter"]'
/** Only follow injection requests to Toyota-owned hosts. */
const ALLOWED_INJECTION_HOSTS = [/(^|\.)toyota-europe\.com$/, /(^|\.)toyota\.co\.il$/]

/**
 * Card selectors, relative to each <article>. Derived from the reference XPaths of one card:
 *   …/article[3]/div/div/h2/a/bdi                    model name
 *   …/article[3]/div/div/div/span/span/div           price without licensing fee
 *   …/article[3]/div/div/div/span/span[2]/div        licensing fee
 *   …/article[3]/div/div/div/span/span[3]/div        total price
 *   …/article[3]/div/div[2]/a/img                    image
 * The absolute prefix (/html/body/main/…/toyota-inject-nc/…) only exists in the browser-rendered page,
 * so selectors start at the card. Price lines are matched by their Hebrew labels, not position.
 */
export const TOYOTA_XPATH = {
  card: '//article[.//h2/a]',
  name: './div/div/h2/a/bdi',
  link: './div/div/h2/a',
  price: './div/div/div/span/span/div[contains(., "החל מ") and not(contains(., "מחיר כולל"))]',
  licensingFee: './div/div/div/span/span/div[contains(., "אגרת רישוי")]',
  totalPrice: './div/div/div/span/span/div[contains(., "מחיר כולל")]',
  /** Powertrain badges, e.g. "היברידי", in the block after the prices. */
  powertrainBadges: './div/div/div[2]//span[not(*)]',
  image: './div/div[2]/a/img',
} as const

const POWERTRAIN_LABELS: Record<string, Powertrain> = {
  'היברידי': 'hybrid',
  'היברידי מתון': 'mild_hybrid',
  'היברידי נטען': 'plug_in_hybrid',
  'פלאג-אין': 'plug_in_hybrid',
  'פלאג אין': 'plug_in_hybrid',
  'חשמלי': 'electric',
  'בנזין': 'petrol',
  'דיזל': 'diesel',
}

interface InjectionData {
  requestString: string
  requestMethod?: string
  requestBody?: string
}

function readInjection(page: HtmlDocument): InjectionData {
  const raw = page.attr(INJECTION_XPATH, 'data-injectiondata')
  if (!raw) throw new Error('Neither model cards nor the model list injection element were found on the new-cars page; the page structure may have changed.')
  const data = JSON.parse(raw) as Partial<InjectionData>
  if (typeof data.requestString !== 'string') throw new Error('Model list injection data has no request URL.')
  const host = new URL(data.requestString).host
  if (!ALLOWED_INJECTION_HOSTS.some((re) => re.test(host))) throw new Error(`Unexpected model list host "${host}".`)
  return { requestString: data.requestString, requestMethod: data.requestMethod, requestBody: data.requestBody }
}

/** Model pages look like https://www.toyota.co.il/new-cars/<slug>. */
const slugFrom = (href: string | null) => (href ? (/\/new-cars\/([^/?#]+)/.exec(href)?.[1] ?? null) : null)

export const toyotaAdapter: ManufacturerAdapter = {
  adapterId: 'toyota-il',
  manufacturerId: 'toyota',
  listingUrl: LISTING_URL,

  async collect({ fetchHtml }) {
    let page = parseHtml(await fetchHtml(LISTING_URL), LISTING_URL)
    if (page.nodes(TOYOTA_XPATH.card).length === 0) {
      const injection = readInjection(page)
      const fragment = await fetchHtml(injection.requestString, {
        method: injection.requestMethod?.toUpperCase() === 'POST' ? 'POST' : 'GET',
        body: injection.requestBody ?? '',
      })
      page = parseHtml(fragment, LISTING_URL)
    }
    const models: ExtractedListingModel[] = []
    const issues: ValidationIssue[] = []

    for (const card of page.nodes(TOYOTA_XPATH.card)) {
      const href = page.attr(TOYOTA_XPATH.link, 'href', card)
      const name = page.text(TOYOTA_XPATH.name, card)
      const slug = slugFrom(href)

      const powertrains: Powertrain[] = []
      for (const node of page.nodes(TOYOTA_XPATH.powertrainBadges, card)) {
        const label = node.textContent?.trim()
        if (!label) continue
        const powertrain = POWERTRAIN_LABELS[label]
        if (powertrain && !powertrains.includes(powertrain)) powertrains.push(powertrain)
        if (!powertrain) {
          issues.push({ code: 'missing_specification', severity: 'warning', message: `Unrecognized powertrain label "${label}" for "${name}".`, field: 'powertrain' })
        }
      }

      models.push({
        externalId: slug ?? `name:${name ?? 'unknown'}`,
        slug,
        name,
        officialUrl: href ? new URL(href, LISTING_URL).toString() : null,
        imageUrl: resolveImageUrl(page.attr(TOYOTA_XPATH.image, 'src', card), LISTING_URL),
        startingPrice: parseIlsAmount(page.text(TOYOTA_XPATH.price, card)),
        licensingFee: parseIlsAmount(page.text(TOYOTA_XPATH.licensingFee, card)),
        publishedTotalPrice: parseIlsAmount(page.text(TOYOTA_XPATH.totalPrice, card)),
        listedPowertrains: powertrains,
        priceConditions: null,
        trims: [],
      })
    }
    return { sourceUrl: LISTING_URL, models, issues }
  },
}
