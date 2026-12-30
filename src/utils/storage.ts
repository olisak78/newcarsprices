/** Safe localStorage access (private mode / SSR tolerant). Keys are mirrored in index.html. */
export const STORAGE_KEYS = { theme: 'icm.theme', locale: 'icm.locale' } as const

export function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

export function writeStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // Ignore quota / privacy errors — preferences are a convenience only.
  }
}
