import { ShieldCheck } from 'lucide-react'
import { Outlet } from 'react-router'
import { useLocale } from '../../hooks/useLocale'

/** Wraps administration routes with a distinct visual treatment. */
export function AdminLayout() {
  const { t } = useLocale()
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 rounded-lg border border-admin/25 bg-admin-soft px-3 py-2 text-sm text-admin">
        <ShieldCheck aria-hidden className="size-4 shrink-0" />
        <span className="font-semibold">{t('nav.adminBadge')}</span>
        <span className="text-admin/80">·</span>
        <span>{t('admin.notice')}</span>
      </div>
      <Outlet />
    </div>
  )
}
