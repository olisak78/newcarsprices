import { Monitor, Moon, Sun } from 'lucide-react'
import { useId, type ReactNode } from 'react'
import { Card, CardHeader } from '../components/common/Card'
import { PageHeader } from '../components/common/PageHeader'
import type { ThemePreference } from '../context/theme/themeContext'
import { useLocale } from '../hooks/useLocale'
import { useTheme } from '../hooks/useTheme'
import { serviceConfig } from '../services'
import type { LocaleCode } from '../types'
import { cn } from '../utils/cn'

interface Option<T extends string> {
  value: T
  label: string
  icon?: ReactNode
  lang?: string
}

function SegmentedControl<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: Option<T>[]; onChange: (v: T) => void }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-lg border border-border bg-surface-muted p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={o.value === value}
          lang={o.lang}
          onClick={() => onChange(o.value)}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition-colors',
            o.value === value ? 'bg-surface font-medium text-fg shadow-sm' : 'text-muted hover:text-fg',
          )}
        >
          {o.icon}
          {o.label}
        </button>
      ))}
    </div>
  )
}

function SettingsSection({ title, children }: { title: string; children: ReactNode }) {
  const id = useId()
  return (
    <Card as="section" aria-labelledby={id}>
      <CardHeader title={title} titleId={id} />
      <div className="p-5">{children}</div>
    </Card>
  )
}

export function SettingsPage() {
  const { t, locale, setLocale } = useLocale()
  const { preference, setPreference } = useTheme()

  return (
    <div className="max-w-2xl space-y-6">
      <PageHeader title={t('settings.title')} description={t('settings.subtitle')} />
      <SettingsSection title={t('settings.appearance')}>
        <SegmentedControl<ThemePreference>
          label={t('theme.label')}
          value={preference}
          onChange={setPreference}
          options={[
            { value: 'light', label: t('theme.light'), icon: <Sun aria-hidden className="size-4" /> },
            { value: 'dark', label: t('theme.dark'), icon: <Moon aria-hidden className="size-4" /> },
            { value: 'system', label: t('theme.system'), icon: <Monitor aria-hidden className="size-4" /> },
          ]}
        />
      </SettingsSection>
      <SettingsSection title={t('settings.language')}>
        <SegmentedControl<LocaleCode>
          label={t('locale.label')}
          value={locale}
          onChange={setLocale}
          options={[
            { value: 'en', label: 'English', lang: 'en' },
            { value: 'he', label: 'עברית', lang: 'he' },
          ]}
        />
      </SettingsSection>
      <SettingsSection title={t('settings.dataSource')}>
        <p className="text-sm text-fg">
          {serviceConfig.mode === 'local' ? t('settings.dataSourceLocal') : t('settings.dataSourceApi')}
        </p>
        <p className="mt-1 font-mono text-xs text-muted" dir="ltr">
          VITE_DATA_SOURCE={serviceConfig.mode}
          {serviceConfig.mode === 'api' && ` · ${serviceConfig.apiBaseUrl}`}
        </p>
      </SettingsSection>
    </div>
  )
}
