import { Hammer } from 'lucide-react'
import { useLocale } from '../../hooks/useLocale'
import { Card } from './Card'
import { PageHeader } from './PageHeader'

export function ComingSoon({ title }: { title: string }) {
  const { t } = useLocale()
  return (
    <div className="space-y-6">
      <PageHeader title={title} />
      <Card className="flex flex-col items-center gap-2 px-6 py-16 text-center">
        <Hammer aria-hidden className="size-6 text-subtle" />
        <p className="text-sm font-medium text-fg">{t('common.comingSoonTitle')}</p>
        <p className="text-sm text-muted">{t('common.comingSoonBody')}</p>
      </Card>
    </div>
  )
}
