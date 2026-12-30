import { Link } from 'react-router'
import { paths } from '../app/paths'
import { Card } from '../components/common/Card'
import { useLocale } from '../hooks/useLocale'

export function NotFoundPage() {
  const { t } = useLocale()
  return (
    <Card className="mx-auto max-w-md px-6 py-14 text-center">
      <p className="text-4xl font-semibold text-subtle">404</p>
      <h1 className="mt-3 text-lg font-semibold text-fg">{t('common.notFoundTitle')}</h1>
      <p className="mt-1 text-sm text-muted">{t('common.notFoundBody')}</p>
      <Link to={paths.dashboard()} className="mt-6 inline-block rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-fg hover:opacity-90">
        {t('common.backToDashboard')}
      </Link>
    </Card>
  )
}
