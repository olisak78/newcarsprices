import type { Powertrain, ValidationIssue } from '../../src/types'
import { parseIlsAmount, resolveImageUrl } from '../normalize'
import { parseHtml, type HtmlDocument } from '../xpath'
import type { ExtractedListingModel, ExtractedTrim, ManufacturerAdapter } from './types'

const LISTING_URL = 'https://www.hyundaimotors.co.il/prices/'

/**
 * Selectors for https://www.hyundaimotors.co.il/prices/ (server-rendered), derived from the reference
 * XPaths of the KONA section:
 *   /html/body/div[9]/main/div/div[4]                         model section
 *   …/div/div[2]/div/h2                                       name
 *   …/div/div/div/img                                         image
 *   …/div[1]/div[2]/div[1]/div                                "starting from" price
 *   …/div[2]/div/table/tbody/tr[n]/td[1]/h3                   trim name
 *   …/div[2]/div/table/tbody/tr[n]/td[2|3|4]/div              price / licensing fee / total
 * The /html/body/div[9] prefix exists only in the browser-rendered page, so sections are matched by shape:
 * every block under <main> holding a model heading and a trim table. Price columns are located by their
 * header text rather than position; the financing and leasing columns are ignored.
 */
export const HYUNDAI_XPATH = {
  section: '//main/div/div[div/div[2]/div/h2 and div[2]/div/table]',
  name: './div[1]/div[2]/div[1]/h2',
  startingPrice: './div[1]/div[2]/div[1]/div',
  image: './div[1]/div[1]//img',
  modelLink: './div[1]/div[2]/div[2]/a',
  headerCells: './div[2]/div/table/thead/tr/th',
  rows: './div[2]/div/table/tbody/tr',
  trimName: './td[1]/h3',
  /** Configuration code from the row's finance link, e.g. …&logisticOcGroupName=1YW5K9A1TEV10100. */
  trimCodeLink: './/a[contains(@href, "logisticOcGroupName=")]',
} as const

/** Header labels of the columns we collect. */
const COLUMN_LABELS = {
  name: 'רמת גימור',
  price: 'מחיר הרכב',
  licensingFee: 'מחיר אגרת רישוי',
  total: 'מחיר כולל אגרת רישוי',
} as const

/**
 * Powertrain words that Hyundai puts in the model name itself (e.g. "TUCSON PHEV").
 * Models without such a word (e.g. "IONIQ 5") are left unknown rather than guessed.
 */
const NAME_POWERTRAIN_TOKENS: [RegExp, Powertrain][] = [
  [/\bPHEV\b|\bPlug-?in\b/i, 'plug_in_hybrid'],
  [/\bHybrid\b/i, 'hybrid'],
  [/\bElectric\b|\bEV\b/i, 'electric'],
]

function powertrainsFromName(name: string | null): Powertrain[] {
  if (!name) return []
  const match = NAME_POWERTRAIN_TOKENS.find(([re]) => re.test(name))
  return match ? [match[1]] : []
}

/** Maps column role → 1-based cell index, from the table header. */
function columnIndexes(page: HtmlDocument, section: Node) {
  const headers = page.nodes(HYUNDAI_XPATH.headerCells, section).map((th) => th.textContent?.replace(/\s+/g, ' ').trim() ?? '')
  const find = (label: string) => {
    const index = headers.findIndex((h) => h === label)
    return index === -1 ? null : index + 1
  }
  return { name: find(COLUMN_LABELS.name), price: find(COLUMN_LABELS.price), licensingFee: find(COLUMN_LABELS.licensingFee), total: find(COLUMN_LABELS.total) }
}

/** Hyundai model pages look like /models/<slug>/. */
const slugFrom = (href: string | null) => (href ? (/\/models\/([^/?#]+)/.exec(href)?.[1] ?? null) : null)

export const hyundaiAdapter: ManufacturerAdapter = {
  adapterId: 'hyundai-il',
  manufacturerId: 'hyundai',
  listingUrl: LISTING_URL,

  async collect({ fetchHtml }) {
    const page = parseHtml(await fetchHtml(LISTING_URL), LISTING_URL)
    const models: ExtractedListingModel[] = []
    const issues: ValidationIssue[] = []

    for (const section of page.nodes(HYUNDAI_XPATH.section)) {
      const name = page.text(HYUNDAI_XPATH.name, section)
      const href = page.attr(HYUNDAI_XPATH.modelLink, 'href', section)
      const slug = slugFrom(href)
      const columns = columnIndexes(page, section)

      const missingColumns = (['name', 'price', 'licensingFee', 'total'] as const).filter((c) => columns[c] === null)
      if (missingColumns.length) {
        // Without the expected columns, trim prices cannot be trusted at all.
        issues.push({
          code: 'structure_changed',
          severity: 'critical',
          message: `Trim table for "${name}" is missing columns: ${missingColumns.map((c) => COLUMN_LABELS[c]).join(', ')}.`,
        })
      }

      const cell = (row: Node, index: number | null, inner = 'div') => (index === null ? null : page.text(`./td[${index}]/${inner}`, row))
      const trims: ExtractedTrim[] = page.nodes(HYUNDAI_XPATH.rows, section).map((row) => ({
        name: page.text(HYUNDAI_XPATH.trimName, row) ?? cell(row, columns.name, '*'),
        code: /logisticOcGroupName=([^&]+)/.exec(page.attr(HYUNDAI_XPATH.trimCodeLink, 'href', row) ?? '')?.[1] ?? null,
        price: parseIlsAmount(cell(row, columns.price)),
        licensingFee: parseIlsAmount(cell(row, columns.licensingFee)),
        publishedTotalPrice: parseIlsAmount(cell(row, columns.total)),
      }))

      models.push({
        externalId: slug ?? `name:${name ?? 'unknown'}`,
        slug,
        name,
        officialUrl: href ? new URL(href, LISTING_URL).toString() : null,
        imageUrl: resolveImageUrl(page.attr(HYUNDAI_XPATH.image, 'src', section), LISTING_URL),
        startingPrice: parseIlsAmount(page.text(HYUNDAI_XPATH.startingPrice, section)),
        // Fees and totals are published per trim, not for the headline price.
        licensingFee: null,
        publishedTotalPrice: null,
        listedPowertrains: powertrainsFromName(name),
        priceConditions: null,
        trims,
      })
    }
    return { sourceUrl: LISTING_URL, models, issues }
  },
}
