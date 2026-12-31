import { JSDOM } from 'jsdom'

export interface HtmlDocument {
  document: Document
  /** All nodes matching `expression`, evaluated relative to `context` (default: document). */
  nodes(expression: string, context?: Node): Node[]
  /** Trimmed, whitespace-normalized text of the first match, or null. */
  text(expression: string, context?: Node): string | null
  /** Attribute value of the first matching element, or null. */
  attr(expression: string, attribute: string, context?: Node): string | null
}

/** Removes invisible bidi control characters (e.g. U+200F) that RTL sites put around numbers and symbols. */
export const stripBidiControls = (value: string) => value.replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '')

const normalizeSpace = (value: string) => stripBidiControls(value).replace(/\s+/g, ' ').trim()

/** Parses HTML without executing scripts and exposes XPath helpers. */
export function parseHtml(html: string, url: string): HtmlDocument {
  const { window } = new JSDOM(html, { url })
  const document = window.document

  const nodes = (expression: string, context: Node = document) => {
    const result = document.evaluate(expression, context, null, window.XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null)
    return Array.from({ length: result.snapshotLength }, (_, i) => result.snapshotItem(i) as Node)
  }

  return {
    document,
    nodes,
    text(expression, context) {
      const node = nodes(expression, context)[0]
      const value = node?.textContent ? normalizeSpace(node.textContent) : ''
      return value || null
    },
    attr(expression, attribute, context) {
      const node = nodes(expression, context)[0]
      return node instanceof window.Element ? node.getAttribute(attribute) : null
    },
  }
}
