import type { ApiErrorShape } from '../../types'
import { serviceConfig } from '../config'
import { ApiError } from './ApiError'

type QueryValue = string | number | boolean | readonly (string | number)[] | undefined | null

function buildUrl(path: string, query?: Record<string, QueryValue>): string {
  const base = serviceConfig.apiBaseUrl.replace(/\/$/, '')
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value === undefined || value === null || value === '') continue
    if (Array.isArray(value)) value.forEach((v) => params.append(key, String(v)))
    else params.set(key, String(value))
  }
  const qs = params.toString()
  return `${base}${path}${qs ? `?${qs}` : ''}`
}

async function request<T>(path: string, init: RequestInit & { query?: Record<string, QueryValue> } = {}): Promise<T> {
  const { query, ...rest } = init
  let response: Response
  try {
    response = await fetch(buildUrl(path, query), {
      ...rest,
      headers: { Accept: 'application/json', ...(rest.body ? { 'Content-Type': 'application/json' } : {}), ...rest.headers },
    })
  } catch (cause) {
    throw new ApiError({ status: 0, code: 'network_error', message: cause instanceof Error ? cause.message : 'Network error' })
  }

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as Partial<ApiErrorShape> | null
    throw new ApiError({
      status: response.status,
      code: body?.code ?? 'http_error',
      message: body?.message ?? response.statusText,
    })
  }
  return (response.status === 204 ? undefined : await response.json()) as T
}

export const httpClient = {
  get: <T>(path: string, query?: Record<string, QueryValue>) => request<T>(path, { method: 'GET', query }),
  post: <T>(path: string, body: unknown) => request<T>(path, { method: 'POST', body: JSON.stringify(body) }),
  put: <T>(path: string, body: unknown) => request<T>(path, { method: 'PUT', body: JSON.stringify(body) }),
  patch: <T>(path: string, body: unknown) => request<T>(path, { method: 'PATCH', body: JSON.stringify(body) }),
}
