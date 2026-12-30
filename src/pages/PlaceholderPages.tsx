// Placeholder routes for upcoming phases. Each will be replaced by a dedicated page module.
import { ComingSoon } from '../components/common/ComingSoon'
import { useLocale } from '../hooks/useLocale'
import type { MessageKey } from '../i18n'

function Placeholder({ titleKey }: { titleKey: MessageKey }) {
  const { t } = useLocale()
  return <ComingSoon title={t(titleKey)} />
}

export const ManufacturersPage = () => <Placeholder titleKey="nav.manufacturers" />
export const ManufacturerDetailsPage = () => <Placeholder titleKey="nav.manufacturers" />
export const VehiclesPage = () => <Placeholder titleKey="nav.vehicles" />
export const VehicleDetailsPage = () => <Placeholder titleKey="nav.vehicles" />
export const ComparePage = () => <Placeholder titleKey="nav.compare" />
export const MonitoringPage = () => <Placeholder titleKey="nav.monitoring" />
