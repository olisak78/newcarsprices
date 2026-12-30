import { Card } from '../common/Card'
import { LoadingRegion, Skeleton } from '../common/States'

export function DashboardSkeleton() {
  return (
    <LoadingRegion className="space-y-6">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        {Array.from({ length: 5 }, (_, i) => (
          <Card key={i} className="space-y-3 p-4">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-8 w-16" />
          </Card>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {Array.from({ length: 2 }, (_, i) => (
          <Card key={i} className="space-y-4 p-5">
            <Skeleton className="h-4 w-40" />
            {Array.from({ length: 5 }, (_, j) => (
              <Skeleton key={j} className="h-3 w-full" />
            ))}
          </Card>
        ))}
      </div>
      <Card className="space-y-4 p-5">
        <Skeleton className="h-4 w-48" />
        {Array.from({ length: 4 }, (_, j) => (
          <Skeleton key={j} className="h-10 w-full" />
        ))}
      </Card>
    </LoadingRegion>
  )
}
