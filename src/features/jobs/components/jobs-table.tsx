import { useEffect, useState } from 'react'
import { getRouteApi } from '@tanstack/react-router'
import { RefreshCw } from 'lucide-react'
import {
    type VisibilityState,
    flexRender,
    getCoreRowModel,
    getFacetedRowModel,
    getFacetedUniqueValues,
    getFilteredRowModel,
    getPaginationRowModel,
    useReactTable,
} from '@tanstack/react-table'
import { cn } from '@/lib/utils'
import { useTableUrlState } from '@/hooks/use-table-url-state'
import { DataTablePagination } from '@/components/data-table'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { executionStatuses, scheduleStatuses } from '../data/data'
import { type Job } from '../data/schema'
import { getJobsColumns } from './jobs-columns'

const route = getRouteApi('/_authenticated/tasks/')

type JobsTableProps = {
    data: Job[]
    isRefreshing: boolean
    executingJobId: number | null
    canManage: boolean
    onRefresh: () => void
    onExecute: (job: Job) => void
    onSchedule: (job: Job) => void
    onParameters: (job: Job) => void
}

export function JobsTable({
    data,
    isRefreshing,
    executingJobId,
    canManage,
    onRefresh,
    onExecute,
    onSchedule,
    onParameters,
}: JobsTableProps) {
    const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
    const columns = getJobsColumns({
        onExecute,
        onSchedule,
        onParameters,
        executingJobId,
        canManage,
    })

    const {
        globalFilter,
        onGlobalFilterChange,
        columnFilters,
        onColumnFiltersChange,
        pagination,
        onPaginationChange,
        ensurePageInRange,
    } = useTableUrlState({
        search: route.useSearch(),
        navigate: route.useNavigate(),
        pagination: { defaultPage: 1, defaultPageSize: 10 },
        globalFilter: { enabled: false, key: 'filter' },
        columnFilters: [
            { columnId: 'scheduleStatus', searchKey: 'schedule', type: 'string' },
            { columnId: 'executionStatus', searchKey: 'execution', type: 'string' },
        ],
    })

    // eslint-disable-next-line react-hooks/incompatible-library
    const table = useReactTable({
        data,
        columns,
        state: {
            columnVisibility,
            columnFilters,
            globalFilter,
            pagination,
        },
        onColumnVisibilityChange: setColumnVisibility,
        globalFilterFn: (row, _columnId, filterValue) => {
            const searchValue = String(filterValue).toLowerCase()
            return [row.original.id, row.original.name, row.original.description]
                .join(' ')
                .toLowerCase()
                .includes(searchValue)
        },
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getFacetedRowModel: getFacetedRowModel(),
        getFacetedUniqueValues: getFacetedUniqueValues(),
        onPaginationChange,
        onGlobalFilterChange,
        onColumnFiltersChange,
    })

    const pageCount = table.getPageCount()
    useEffect(() => {
        ensurePageInRange(pageCount)
    }, [pageCount, ensurePageInRange])

    return (
        <div className='flex flex-1 flex-col gap-4'>
            <div className='flex flex-wrap items-center gap-2'>
                <Select
                    value={
                        (table.getColumn('scheduleStatus')?.getFilterValue() as string) ||
                        'all'
                    }
                    onValueChange={(value) =>
                        table
                            .getColumn('scheduleStatus')
                            ?.setFilterValue(value === 'all' ? undefined : value)
                    }
                >
                    <SelectTrigger size='sm' className='w-32'>
                        <SelectValue placeholder='定时状态' />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value='all'>定时状态</SelectItem>
                        {scheduleStatuses.map((status) => (
                            <SelectItem key={status.value} value={status.value}>
                                <status.icon />
                                {status.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <Select
                    value={
                        (table.getColumn('executionStatus')?.getFilterValue() as string) ||
                        'all'
                    }
                    onValueChange={(value) =>
                        table
                            .getColumn('executionStatus')
                            ?.setFilterValue(value === 'all' ? undefined : value)
                    }
                >
                    <SelectTrigger size='sm' className='w-32'>
                        <SelectValue placeholder='执行状态' />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value='all'>执行状态</SelectItem>
                        {executionStatuses.map((status) => (
                            <SelectItem key={status.value} value={status.value}>
                                <status.icon />
                                {status.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <Button
                    variant='outline'
                    size='sm'
                    className='ml-auto'
                    onClick={onRefresh}
                    disabled={isRefreshing}
                >
                    <RefreshCw
                        className={isRefreshing ? 'animate-spin' : undefined}
                    />
                    刷新
                </Button>
            </div>
            <div className='overflow-hidden rounded-md border'>
                <Table className='min-w-5xl table-fixed'>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <TableHead
                                        key={header.id}
                                        colSpan={header.colSpan}
                                        className={cn(
                                            header.column.columnDef.meta?.className,
                                            header.column.columnDef.meta?.thClassName
                                        )}
                                    >
                                        {header.isPlaceholder
                                            ? null
                                            : flexRender(
                                                header.column.columnDef.header,
                                                header.getContext()
                                            )}
                                    </TableHead>
                                ))}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow key={row.id}>
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell
                                            key={cell.id}
                                            className={cn(
                                                cell.column.columnDef.meta?.className,
                                                cell.column.columnDef.meta?.tdClassName
                                            )}
                                        >
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext()
                                            )}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length}
                                    className='h-24 text-center'
                                >
                                    暂无符合条件的任务。
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
            <DataTablePagination table={table} className='mt-auto' />
        </div>
    )
}
