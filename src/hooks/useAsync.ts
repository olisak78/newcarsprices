import { useCallback, useEffect, useState } from 'react'

export type AsyncState<T> =
  | { status: 'loading'; data: undefined; error: undefined }
  | { status: 'success'; data: T; error: undefined }
  | { status: 'error'; data: undefined; error: unknown }

type Settled<T> = { loader: () => Promise<T>; attempt: number } & (
  | { status: 'success'; data: T }
  | { status: 'error'; error: unknown }
)

/**
 * Runs an async loader and tracks its state. Pass a stable loader (module function or
 * `useCallback`); a new loader identity triggers a reload. Stale responses are discarded.
 */
export function useAsync<T>(loader: () => Promise<T>): AsyncState<T> & { reload: () => void } {
  const [attempt, setAttempt] = useState(0)
  const [settled, setSettled] = useState<Settled<T> | null>(null)

  useEffect(() => {
    let active = true
    loader().then(
      (data) => active && setSettled({ loader, attempt, status: 'success', data }),
      (error: unknown) => active && setSettled({ loader, attempt, status: 'error', error }),
    )
    return () => {
      active = false
    }
  }, [loader, attempt])

  const reload = useCallback(() => setAttempt((n) => n + 1), [])

  // Loading is derived: any settled result that doesn't belong to the current request is stale.
  const isCurrent = settled !== null && settled.loader === loader && settled.attempt === attempt
  if (!isCurrent) return { status: 'loading', data: undefined, error: undefined, reload }
  return settled.status === 'success'
    ? { status: 'success', data: settled.data, error: undefined, reload }
    : { status: 'error', data: undefined, error: settled.error, reload }
}
