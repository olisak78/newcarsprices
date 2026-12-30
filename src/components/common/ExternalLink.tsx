import { ExternalLink as ExternalIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { useLocale } from '../../hooks/useLocale'
import { cn } from '../../utils/cn'

export function ExternalLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  const { t } = useLocale()
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn('inline-flex items-center gap-1 font-medium text-accent hover:underline', className)}
    >
      {children}
      <ExternalIcon aria-hidden className="size-3.5 shrink-0" />
      <span className="sr-only">{t('common.opensInNewTab')}</span>
    </a>
  )
}
