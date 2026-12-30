import { Gauge } from 'lucide-react'
import { NavLink } from 'react-router'
import { navigation, settingsNavItem, type NavItem, type NavSection } from '../../app/navigation'
import { paths } from '../../app/paths'
import { useLocale } from '../../hooks/useLocale'
import { cn } from '../../utils/cn'

function NavItemLink({ item, admin, onNavigate }: { item: NavItem; admin?: boolean; onNavigate?: () => void }) {
  const { t } = useLocale()
  const { to, labelKey, icon: Icon, end } = item
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          'flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm transition-colors',
          isActive
            ? admin
              ? 'bg-surface font-medium text-admin shadow-sm'
              : 'bg-accent-soft font-medium text-accent'
            : 'text-muted hover:bg-surface-hover hover:text-fg',
        )
      }
    >
      <Icon aria-hidden className="size-4 shrink-0" />
      {t(labelKey)}
    </NavLink>
  )
}

function NavGroup({ section, onNavigate }: { section: NavSection; onNavigate?: () => void }) {
  const { t } = useLocale()
  const isAdmin = section.id === 'admin'
  return (
    <div className={cn(isAdmin && 'rounded-lg border border-admin/20 bg-admin-soft/60 p-2')}>
      <p className={cn('mb-1 px-2 text-[11px] font-semibold tracking-wider uppercase', isAdmin ? 'text-admin' : 'text-subtle')}>
        {t(section.labelKey)}
      </p>
      <ul className="space-y-0.5">
        {section.items.map((item) => (
          <li key={item.to}>
            <NavItemLink item={item} admin={isAdmin} onNavigate={onNavigate} />
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { t } = useLocale()
  return (
    <div className="flex h-full flex-col gap-6 px-3 py-4">
      <NavLink to={paths.dashboard()} onClick={onNavigate} className="flex items-center gap-2.5 px-2">
        <span className="inline-flex size-8 items-center justify-center rounded-lg bg-accent text-accent-fg">
          <Gauge aria-hidden className="size-4.5" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-fg">{t('app.name')}</span>
          <span className="block truncate text-xs text-subtle">{t('app.tagline')}</span>
        </span>
      </NavLink>
      <nav aria-label={t('app.name')} className="flex flex-1 flex-col gap-5">
        {navigation.map((section) => (
          <NavGroup key={section.id} section={section} onNavigate={onNavigate} />
        ))}
        <div className="mt-auto border-t border-border pt-3">
          <NavItemLink item={settingsNavItem} onNavigate={onNavigate} />
        </div>
      </nav>
    </div>
  )
}
