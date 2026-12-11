import { getDashboardName } from './dashboard-data'
import { Dashboard } from '@/features/dashboard'
import { TaskOperationsDashboard } from '@/features/dashboard/task-operations-dashboard'

type DashboardDetailProps = {
    dashboardId: string
}

export function DashboardDetail({ dashboardId }: DashboardDetailProps) {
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