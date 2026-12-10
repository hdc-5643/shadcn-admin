import { createFileRoute } from '@tanstack/react-router'
import { getDashboardName } from '@/features/analysis/dashboards'
import { Dashboard } from '@/features/dashboard'
import { TaskOperationsDashboard } from '@/features/dashboard/task-operations-dashboard'

export const Route = createFileRoute(
    '/_authenticated/analysis/dashboards/$dashboardId'
)({
    component: DashboardDetail,
})

function DashboardDetail() {
    const { dashboardId } = Route.useParams()

    if (dashboardId === 'task-operations') {
        return <TaskOperationsDashboard />
    }

    return (
        <Dashboard
            title={getDashboardName(dashboardId) ?? 'BI 仪表盘'}
            topNavLinks={[
                {
                    title: '仪表盘',
                    href: '/analysis/dashboards',
                    isActive: true,
                },
            ]}
        />
    )
}