import { type ColumnDef } from '@tanstack/react-table'
import { Badge } from '@/components/ui/badge'
import { executionStatuses, scheduleStatuses } from '../data/data'
import { type Job } from '../data/schema'

function formatDateTime(value: string | null) {
    if (!value) return '未安排'

    return new Intl.DateTimeFormat('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
    }).format(new Date(value))
}

export const jobsColumns: ColumnDef<Job>[] = [
    {
        accessorKey: 'id',
        header: '编号',
        meta: {
            className: 'w-20 text-center',
        },
        cell: ({ row }) => row.getValue('id'),
        enableHiding: false,
    },
    {
        accessorKey: 'name',
        header: '清单名称',
        meta: {
            className: 'ps-1 max-w-0 w-1/3',
            tdClassName: 'ps-4',
        },
        cell: ({ row }) => (
            <div className='min-w-48 space-y-1'>
                <div className='truncate font-medium'>{row.original.name}</div>
                <div className='truncate text-xs text-muted-foreground'>
                    {row.original.description || '暂无说明'}
                </div>
            </div>
        ),
    },
    {
        accessorKey: 'category',
        header: '分类',
        cell: ({ row }) => (
            <Badge variant='outline'>{row.original.category || '未分类'}</Badge>
        ),
    },
    {
        id: 'scheduleStatus',
        accessorFn: (row) => (row.schedule.enabled ? 'enabled' : 'disabled'),
        header: '定时状态',
        cell: ({ row }) => {
            const status = scheduleStatuses.find(
                (item) => item.value === row.getValue('scheduleStatus')
            )

            if (!status) return null

            return (
                <div className='flex items-center gap-2'>
                    <status.icon className='size-4 text-muted-foreground' />
                    <span>{status.label}</span>
                </div>
            )
        },
        filterFn: (row, id, value: string[]) => value.includes(row.getValue(id)),
    },
    {
        id: 'executionStatus',
        accessorFn: (row) => row.lastExecution?.status ?? 'never',
        header: '最近执行',
        cell: ({ row }) => {
            const status = executionStatuses.find(
                (item) => item.value === row.getValue('executionStatus')
            )

            if (!status) return null

            return (
                <div className='flex items-center gap-2'>
                    <status.icon className='size-4 text-muted-foreground' />
                    <div>
                        <div>{status.label}</div>
                        {row.original.lastExecution && (
                            <div className='text-xs text-muted-foreground'>
                                {row.original.lastExecution.rowCount} 行 ·{' '}
                                {row.original.lastExecution.durationMs} 毫秒
                            </div>
                        )}
                    </div>
                </div>
            )
        },
        filterFn: (row, id, value: string[]) => value.includes(row.getValue(id)),
    },
    {
        id: 'nextRunAt',
        accessorFn: (row) => row.schedule.nextRunAt,
        header: '下次执行',
        cell: ({ row }) => (
            <span className='whitespace-nowrap text-muted-foreground'>
                {formatDateTime(row.original.schedule.nextRunAt)}
            </span>
        ),
    },
]
