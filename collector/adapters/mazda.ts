import type { LocalizedText } from '../../src/types'
import { parseIlsAmount, resolveImageUrl } from '../normalize'
import { parseHtml } from '../xpath'
import type { ExtractedListingModel, ManufacturerAdapter } from './types'

const LISTING_URL = 'https://mazda.co.il/models'

/**
 * XPath selectors for https://mazda.co.il/models.
 *
 * Derived from the reference XPaths of the first model card:
 *   card     //*[@id="mainContent"]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]
 *   name     …/h3[1]
 *   price    …/p[2]
 *   fee      …/p[3]
 *   picture  /html/body/div[2]/main/div/div/div[3]/div/div/div/a/div/div/img
 *
 * The positional card path is generalized to "every div directly containing a model heading",
 * and price/fee are matched by their Hebrew labels instead of position, so an absent promo
 * line (p[1]) cannot shift them.
 */
export const MAZDA_XPATH = {
  card: '//*[@id="mainContent"]//div[h3]',
  name: './h3[1]',
  price: './p[contains(., "החל מ")][1]',
  licensingFee: './p[contains(., "אגרת רישוי")][1]',
  conditions: './p[not(contains(., "החל מ")) and not(contains(., "אגרת רישוי"))][1]',
  image: '../a//img',
  modelLink: './/a[contains(@href, "/model/")]',
} as const

/** English renderings of known promo phrases. Unknown phrases keep the Hebrew original. */
const KNOWN_CONDITIONS: Record<string, string> = {
  'עכשיו בהנחת אונליין': 'Now with an online discount',
}

function toConditions(text: string | null): LocalizedText | null {
  if (!text) return null
  return { en: KNOWN_CONDITIONS[text] ?? text, he: text }
}

/** Mazda model pages look like /model/1004/<name>; the numeric id is stable across runs. */
function externalIdFrom(href: string | null): string | null {
  return href ? (/\/model\/(\d+)(?:\/|$)/.exec(href)?.[1] ?? null) : null
}

export const mazdaAdapter: ManufacturerAdapter = {
  adapterId: 'mazda-il',
  manufacturerId: 'mazda',
  listingUrl: LISTING_URL,

  async collect({ fetchHtml }) {
    const page = parseHtml(await fetchHtml(LISTING_URL), LISTING_URL)
    const models: ExtractedListingModel[] = []

    for (const card of page.nodes(MAZDA_XPATH.card)) {
      const href = page.attr(MAZDA_XPATH.modelLink, 'href', card)
      const name = page.text(MAZDA_XPATH.name, card)
      const officialUrl = href ? new URL(href, LISTING_URL).toString() : null
      models.push({
        // Fall back to the name so a card without a link still surfaces in validation.
        externalId: externalIdFrom(href) ?? `name:${name ?? 'unknown'}`,
        slug: null,
        name,
        officialUrl,
        imageUrl: resolveImageUrl(page.attr(MAZDA_XPATH.image, 'src', card), LISTING_URL),
        startingPrice: parseIlsAmount(page.text(MAZDA_XPATH.price, card)),
        licensingFee: parseIlsAmount(page.text(MAZDA_XPATH.licensingFee, card)),
        // The Mazda listing publishes neither a total nor a powertrain.
        publishedTotalPrice: null,
        listedPowertrains: [],
        trims: [],
        priceConditions: toConditions(page.text(MAZDA_XPATH.conditions, card)),
      })
    }
    return { sourceUrl: LISTING_URL, models, issues: [] }
  },
}
