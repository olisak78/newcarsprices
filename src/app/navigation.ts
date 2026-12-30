import { Activity, Car, Factory, GitCompareArrows, LayoutDashboard, Settings, type LucideIcon } from 'lucide-react'
import type { MessageKey } from '../i18n'
import { paths } from './paths'

export interface NavItem {
  to: string
  labelKey: MessageKey
  icon: LucideIcon
  end?: boolean
}

export interface NavSection {
  id: 'market' | 'admin'
  labelKey: MessageKey
  items: NavItem[]
}

export const navigation: NavSection[] = [
  {
    id: 'market',
    labelKey: 'nav.section.market',
    items: [
      { to: paths.dashboard(), labelKey: 'nav.dashboard', icon: LayoutDashboard, end: true },
      { to: paths.manufacturers(), labelKey: 'nav.manufacturers', icon: Factory },
      { to: paths.vehicles(), labelKey: 'nav.vehicles', icon: Car },
      { to: paths.compare(), labelKey: 'nav.compare', icon: GitCompareArrows },
    ],
  },
  {
    id: 'admin',
    labelKey: 'nav.section.admin',
    items: [
      { to: paths.monitoring(), labelKey: 'nav.monitoring', icon: Activity },
    ],
  },
]

/** Pinned to the bottom of the sidebar; a user preference, not an admin function. */
export const settingsNavItem: NavItem = { to: paths.settings(), labelKey: 'nav.settings', icon: Settings }
