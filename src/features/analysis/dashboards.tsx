import { useEffect } from 'react'
import { getRouteApi, Link } from '@tanstack/react-router'
import {
    type ColumnDef,
    flexRender,
    getCoreRowModel,
    getPaginationRowModel,
    useReactTable,
} from '@tanstack/react-table'
import { BarChart3, Eye } from 'lucide-react'
import { dashboards, type DashboardItem } from './dashboard-data'
import { cn } from '@/lib/utils'
import { useTableUrlState } from '@/hooks/use-table-url-state'
import { DataTablePagination } from '@/components/data-table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { PageBreadcrumb } from '@/components/layout/page-breadcrumb'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { ThemeSwitch } from '@/components/theme-switch'

const route = getRouteApi('/_authenticated/analysis/dashboards/')

const columns: ColumnDef<DashboardItem>[] = [
    {
        accessorKey: 'sequence',
        header: '编号',
        meta: {
            className: 'w-20 text-center',
        },
    },
    {
        accessorKey: 'name',
        header: '仪表盘名称',
        cell: ({ row }) => (
            <Link
                to='/analysis/dashboards/$dashboardId'
                params={{ dashboardId: row.original.id }}
                className='flex items-center gap-2 font-medium hover:underline'
            >
                <BarChart3 className='size-4 text-muted-foreground' />
                {row.original.name}
            </Link>
        ),
    },
    {
        accessorKey: 'description',
        header: '说明',
        meta: {
            className: 'max-w-md',
            tdClassName: 'text-muted-foreground',
        },
    },
    {
        accessorKey: 'pageCount',
        header: '页面数',
        meta: {
            className: 'w-28 text-center',
        },
    },
    {
        accessorKey: 'updatedAt',
        header: '更新时间',
        meta: {
            className: 'w-48',
        },
    },
    {
        id: 'status',
        header: '状态',
        meta: {
            className: 'w-24 text-center',
        },
        cell: () => <Badge variant='secondary'>已发布</Badge>,
    },
    {
        id: 'actions',
        header: '操作',
        meta: {
            className: 'w-24 text-center',
        },
        cell: ({ row }) => (
            <Button variant='ghost' size='icon' asChild>
                <Link
                    to='/analysis/dashboards/$dashboardId'
                    params={{ dashboardId: row.original.id }}
                    aria-label={`查看${row.original.name}`}
                >
                    <Eye />
                </Link>
            </Button>
        ),
    },
]

export function AnalysisDashboards() {
    const {
        pagination,
        onPaginationChange,
        ensurePageInRange,
    } = useTableUrlState({
        search: route.useSearch(),
        navigate: route.useNavigate(),
        pagination: { defaultPage: 1, defaultPageSize: 10 },
        globalFilter: { enabled: false },
    })

    // eslint-disable-next-line react-hooks/incompatible-library
    const table = useReactTable({
        data: dashboards,
        columns,
        state: {
            pagination,
        },
        onPaginationChange,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
    })

    const pageCount = table.getPageCount()
    useEffect(() => {
        ensurePageInRange(pageCount)
    }, [pageCount, ensurePageInRange])

    return (
        <>
            <Header>
                <PageBreadcrumb items={[{ title: '仪表盘' }]} />
                <ThemeSwitch />
                <ConfigDrawer />
                <ProfileDropdown />
            </Header>

            <Main className='flex flex-1 flex-col gap-4 sm:gap-6'>
                <div className='flex flex-1 flex-col gap-4'>
                    <div className='overflow-hidden rounded-md border'>
                        <Table className='min-w-4xl'>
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
                                            暂无仪表盘。
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                    <DataTablePagination table={table} className='mt-auto' />
                </div>
            </Main>
        </>
    )
}