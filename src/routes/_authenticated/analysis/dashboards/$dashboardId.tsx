import { createFileRoute } from '@tanstack/react-router'
import { DashboardDetailRoute } from '@/features/analysis/dashboard-detail-route'

export const Route = createFileRoute(
    '/_authenticated/analysis/dashboards/$dashboardId'
)({
    component: DashboardDetailRoute,
})