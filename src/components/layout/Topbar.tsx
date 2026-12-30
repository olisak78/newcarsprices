import { Languages, Menu, Monitor, Moon, Sun } from 'lucide-react'
import { useLocale } from '../../hooks/useLocale'
import { useTheme } from '../../hooks/useTheme'
import type { ThemePreference } from '../../context/theme/themeContext'

const NEXT_THEME: Record<ThemePreference, ThemePreference> = { light: 'dark', dark: 'system', system: 'light' }
const THEME_ICON = { light: Sun, dark: Moon, system: Monitor }

const iconButton =
  'inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-sm text-muted transition-colors hover:bg-surface-hover hover:text-fg'

export function Topbar({ onOpenMenu }: { onOpenMenu: () => void }) {
  const { t, locale, setLocale } = useLocale()
  const { preference, setPreference } = useTheme()
  const ThemeIcon = THEME_ICON[preference]

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-border bg-page/85 px-4 backdrop-blur sm:px-6">
      <button type="button" onClick={onOpenMenu} className={`${iconButton} lg:hidden`} aria-label={t('nav.openMenu')}>
        <Menu aria-hidden className="size-4" />
      </button>
      <div className="flex-1" />
      <button
        type="button"
        onClick={() => setLocale(locale === 'en' ? 'he' : 'en')}
        className={iconButton}
        aria-label={`${t('locale.label')}: ${t('locale.switchTo')}`}
        lang={locale === 'en' ? 'he' : 'en'}
      >
        <Languages aria-hidden className="size-4" />
        <span>{t('locale.switchTo')}</span>
      </button>
      <button
        type="button"
        onClick={() => setPreference(NEXT_THEME[preference])}
        className={iconButton}
        aria-label={`${t('theme.label')}: ${t(`theme.${preference}`)}`}
        title={`${t('theme.label')}: ${t(`theme.${preference}`)}`}
      >
        <ThemeIcon aria-hidden className="size-4" />
      </button>
    </header>
  )
}
