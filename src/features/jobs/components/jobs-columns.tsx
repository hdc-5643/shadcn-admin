import { type ColumnDef } from '@tanstack/react-table'
import { Button } from '@/components/ui/button'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { executionStatuses, scheduleStatuses } from '../data/data'
import { type Job } from '../data/schema'

function formatDateTime(value: string | null) {
  if (!value) return '尚未执行'

  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))
}

type JobsColumnActions = {
  onExecute: (job: Job) => void
  onSchedule: (job: Job) => void
  onParameters: (job: Job) => void
  executingJobId: number | null
  canManage: boolean
}

export function getJobsColumns({
  onExecute,
  onSchedule,
  onParameters,
  executingJobId,
  canManage,
}: JobsColumnActions): ColumnDef<Job>[] {
  return [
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
      header: '任务',
      meta: {
        className: 'w-[24%] px-4',
      },
      cell: ({ row }) => (
        <div className='min-w-44 truncate font-medium'>
          {row.original.name}
        </div>
      ),
    },
    {
      accessorKey: 'description',
      header: '说明',
      meta: {
        className: 'max-w-0 w-[32%] px-4',
      },
      cell: ({ row }) => {
        const description = row.original.description || '暂无说明'

        return (
          <Tooltip>
            <TooltipTrigger asChild>
              <div className='max-w-80 cursor-default truncate text-muted-foreground'>
                {description}
              </div>
            </TooltipTrigger>
            <TooltipContent className='max-w-96 whitespace-normal'>
              {description}
            </TooltipContent>
          </Tooltip>
        )
      },
    },
    {
      id: 'scheduleStatus',
      accessorFn: (row) =>
        !row.schedule.configured
          ? 'unconfigured'
          : row.schedule.enabled
            ? 'enabled'
            : 'paused',
      header: '定时状态',
      meta: {
        className: 'w-32 px-4',
      },
      cell: ({ row }) => {
        const status = scheduleStatuses.find(
          (item) => item.value === row.getValue('scheduleStatus')
        )

        if (!status) return null

        const schedule = row.original.schedule
        const details = [
          schedule.summary,
          schedule.nextRunAt
            ? `下次执行：${formatDateTime(schedule.nextRunAt)}`
            : null,
        ].filter(Boolean).join('\n')

        return (
          <Tooltip>
            <TooltipTrigger asChild>
              <div className='flex cursor-default items-center gap-2'>
                <status.icon className='size-4 text-muted-foreground' />
                <span>{status.label}</span>
              </div>
            </TooltipTrigger>
            {details && (
              <TooltipContent className='max-w-80 whitespace-pre-line'>
                {details}
              </TooltipContent>
            )}
          </Tooltip>
        )
      },
      filterFn: (row, id, value: string) => row.getValue(id) === value,
    },
    {
      id: 'executionStatus',
      accessorFn: (row) => row.lastExecution?.status ?? 'never',
      header: '最近执行',
      meta: {
        className: 'w-44 px-4',
      },
      cell: ({ row }) => {
        const status = executionStatuses.find(
          (item) => item.value === row.getValue('executionStatus')
        )

        if (!status) return null

        return (
          <div className='flex items-center gap-2'>
            <status.icon className='size-4 text-muted-foreground' />
            <div>
              <div className='whitespace-nowrap'>
                {formatDateTime(row.original.lastExecution?.finishedAt ?? null)}
              </div>
              {row.original.lastExecution && (
                <div className='text-xs text-muted-foreground'>
                  {status.label} · {row.original.lastExecution.rowCount} 行
                </div>
              )}
            </div>
          </div>
        )
      },
      filterFn: (row, id, value: string) => row.getValue(id) === value,
    },
    {
      id: 'actions',
      header: '操作',
      meta: {
        className: 'w-48 px-4',
      },
      enableHiding: false,
      cell: ({ row }) => (
        <div className='flex items-center gap-1 whitespace-nowrap'>
          <Button
            size='sm'
            onClick={() => onExecute(row.original)}
            disabled={executingJobId === row.original.id}
          >
            {executingJobId === row.original.id ? '执行中' : '执行'}
          </Button>
          <Button
            size='sm'
            variant='outline'
            onClick={() => onSchedule(row.original)}
            disabled={!canManage}
          >
            定时
          </Button>
          <Button
            size='sm'
            variant='outline'
            onClick={() => onParameters(row.original)}
          >
            参数
          </Button>
        </div>
      ),
    },
  ]
}