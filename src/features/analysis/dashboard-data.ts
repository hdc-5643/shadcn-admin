export type DashboardItem = {
    id: string
    sequence: number
    name: string
    description: string
    pageCount: number
    updatedAt: string
}

export const dashboards: DashboardItem[] = [
    {
        id: 'sales-overview',
        sequence: 1,
        name: '销售经营分析',
        description: '展示收入趋势、订阅增长、销售量和近期销售表现。',
        pageCount: 2,
        updatedAt: '2026-12-10 09:30',
    },
    {
        id: 'user-growth',
        sequence: 2,
        name: '用户增长分析',
        description: '展示访问流量、独立访客、流量来源和设备分布。',
        pageCount: 2,
        updatedAt: '2026-12-09 16:20',
    },
    {
        id: 'task-operations',
        sequence: 3,
        name: '任务运行监控',
        description: '展示任务执行趋势、运行状态、成功率和任务排行。',
        pageCount: 1,
        updatedAt: '2026-12-10 14:00',
    },
]

export function getDashboardName(dashboardId: string) {
    return dashboards.find((dashboard) => dashboard.id === dashboardId)?.name
}