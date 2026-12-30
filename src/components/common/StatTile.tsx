import type { LucideIcon } from 'lucide-react'
import { cn } from '../../utils/cn'
import { Card } from './Card'

interface StatTileProps {
  label: string
  value: string
  hint?: string
  icon: LucideIcon
  className?: string
}

export function StatTile({ label, value, hint, icon: Icon, className }: StatTileProps) {
  return (
    <Card className={cn('p-4', className)}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm text-muted">{label}</p>
        <Icon aria-hidden className="size-4 text-subtle" />
      </div>
      <p className="mt-2 text-3xl font-semibold tracking-tight text-fg">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </Card>
  )
}
