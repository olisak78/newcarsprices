import { AlertCircle, Inbox, RotateCw } from 'lucide-react'
import type { ReactNode } from 'react'
import { useLocale } from '../../hooks/useLocale'
import { cn } from '../../utils/cn'

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn('animate-pulse rounded-md bg-surface-muted', className)} />
}

/** Announces loading to assistive tech while rendering skeleton placeholders. */
export function LoadingRegion({ children, className }: { children: ReactNode; className?: string }) {
  const { t } = useLocale()
  return (
    <div role="status" aria-live="polite" className={className}>
      <span className="sr-only">{t('common.loading')}</span>
      {children}
    </div>
  )
}

interface MessageStateProps {
  title?: string
  description?: string
  action?: ReactNode
  className?: string
}

export function EmptyState({ title, description, action, className }: MessageStateProps) {
  const { t } = useLocale()
  return (
    <div className={cn('flex flex-col items-center justify-center gap-2 px-6 py-10 text-center', className)}>
      <Inbox aria-hidden className="size-6 text-subtle" />
      <p className="text-sm font-medium text-fg">{title ?? t('common.emptyTitle')}</p>
      {description && <p className="max-w-sm text-sm text-muted">{description}</p>}
      {action}
    </div>
  )
}

export function ErrorState({ title, description, onRetry, className }: MessageStateProps & { onRetry?: () => void }) {
  const { t } = useLocale()
  return (
    <div role="alert" className={cn('flex flex-col items-center justify-center gap-2 px-6 py-10 text-center', className)}>
      <AlertCircle aria-hidden className="size-6 text-critical" />
      <p className="text-sm font-medium text-fg">{title ?? t('common.errorTitle')}</p>
      <p className="max-w-sm text-sm text-muted">{description ?? t('common.errorBody')}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-sm font-medium text-fg hover:bg-surface-hover"
        >
          <RotateCw aria-hidden className="size-3.5" />
          {t('common.retry')}
        </button>
      )}
    </div>
  )
}
