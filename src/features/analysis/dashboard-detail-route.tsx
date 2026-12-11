import { useParams } from '@tanstack/react-router'
import { DashboardDetail } from './dashboard-detail'

export function DashboardDetailRoute() {
    const { dashboardId } = useParams({
        from: '/_authenticated/analysis/dashboards/$dashboardId',
    })

    return <DashboardDetail dashboardId={dashboardId} />
}