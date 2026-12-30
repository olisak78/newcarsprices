import type { ApiErrorShape } from '../../types'

export class ApiError extends Error implements ApiErrorShape {
  readonly status: number
  readonly code: string

  constructor({ status, code, message }: ApiErrorShape) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }

  static notFound(what: string) {
    return new ApiError({ status: 404, code: 'not_found', message: `${what} not found` })
  }
}

export const isNotFound = (error: unknown) => error instanceof ApiError && error.status === 404
