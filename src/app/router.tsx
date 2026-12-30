import { createBrowserRouter } from 'react-router'
import { AdminLayout } from '../components/layout/AdminLayout'
import { AppLayout } from '../components/layout/AppLayout'
import { DashboardPage } from '../pages/DashboardPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { ManufacturerDetailsPage } from '../pages/ManufacturerDetailsPage'
import {
  ComparePage,
  ManufacturersPage,
  MonitoringPage,
  VehicleDetailsPage,
  VehiclesPage,
} from '../pages/PlaceholderPages'
import { SettingsPage } from '../pages/SettingsPage'

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'manufacturers', element: <ManufacturersPage /> },
      { path: 'manufacturers/:slug', element: <ManufacturerDetailsPage /> },
      { path: 'vehicles', element: <VehiclesPage /> },
      { path: 'vehicles/:id', element: <VehicleDetailsPage /> },
      { path: 'compare', element: <ComparePage /> },
      {
        path: 'admin',
        element: <AdminLayout />,
        children: [{ path: 'monitoring', element: <MonitoringPage /> }],
      },
      { path: 'settings', element: <SettingsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
