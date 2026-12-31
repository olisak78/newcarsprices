import { stripBidiControls } from './xpath'

/** Extracts a shekel amount from text such as "החל מ-₪179,900", "₪2,450 כולל מע"מ" or "159,990 ₪". */
export function parseIlsAmount(raw: string | null): number | null {
  if (!raw) return null
  const text = stripBidiControls(raw)
  const match = /₪\s*([\d,]+(?:\.\d+)?)/.exec(text) ?? /([\d,]+(?:\.\d+)?)\s*(?:₪|ש"ח|ש״ח)/.exec(text)
  if (!match) return null
  const amount = Number(match[1].replace(/,/g, ''))
  return Number.isFinite(amount) ? Math.round(amount) : null
}

/** Resolves Next.js optimized image URLs (/_next/image?url=…) to the original asset URL. */
export function resolveImageUrl(src: string | null, pageUrl: string): string | null {
  if (!src) return null
  const resolved = new URL(src, pageUrl)
  if (resolved.pathname === '/_next/image') {
    const original = resolved.searchParams.get('url')
    if (original) return new URL(original, pageUrl).toString()
  }
  return resolved.toString()
}

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
