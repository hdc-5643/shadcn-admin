import {
    Activity,
    CheckCircle2,
    Clock3,
    Rows3,
    TrendingDown,
    TrendingUp,
} from 'lucide-react'
import {
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Line,
    LineChart,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { PageBreadcrumb } from '@/components/layout/page-breadcrumb'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { ThemeSwitch } from '@/components/theme-switch'

const executionTrend = [
    { date: '12月4日', success: 42, failed: 4 },
    { date: '12月5日', success: 48, failed: 3 },
    { date: '12月6日', success: 45, failed: 6 },
    { date: '12月7日', success: 56, failed: 2 },
    { date: '12月8日', success: 51, failed: 5 },
    { date: '12月9日', success: 61, failed: 3 },
    { date: '12月10日', success: 68, failed: 2 },
]

const statusDistribution = [
    { name: '成功', value: 372, color: '#2563EB' },
    { name: '失败', value: 25, color: '#EF4444' },
    { name: '运行中', value: 8, color: '#F59E0B' },
]

const qualityTrend = [
    { date: '12月4日', successRate: 91.3 },
    { date: '12月5日', successRate: 94.1 },
    { date: '12月6日', successRate: 88.2 },
    { date: '12月7日', successRate: 96.6 },
    { date: '12月8日', successRate: 91.1 },
    { date: '12月9日', successRate: 95.3 },
    { date: '12月10日', successRate: 97.1 },
]

const taskRanking = [
    { name: '销售日报同步', runs: 96, successRate: '99.0%', duration: '1.2 秒' },
    { name: '客户数据更新', runs: 84, successRate: '97.6%', duration: '2.7 秒' },
    { name: '飞书多维表推送', runs: 72, successRate: '98.6%', duration: '1.8 秒' },
    { name: '库存预警检查', runs: 63, successRate: '95.2%', duration: '2.9 秒' },
    { name: '经营指标汇总', runs: 52, successRate: '100%', duration: '2.3 秒' },
]

const metrics = [
    {
        title: '任务总数',
        value: '24',
        description: '21 个任务已启用',
        change: '3 个未启用',
        icon: Rows3,
        trend: 'neutral',
    },
    {
        title: '今日执行',
        value: '70',
        description: '较昨日增加 6 次',
        change: '9.4%',
        icon: Activity,
        trend: 'up',
    },
    {
        title: '执行成功率',
        value: '97.1%',
        description: '较上周提高 1.8%',
        change: '1.8%',
        icon: CheckCircle2,
        trend: 'up',
    },
    {
        title: '平均耗时',
        value: '1.8 秒',
        description: '较上周缩短 0.3 秒',
        change: '14.3%',
        icon: Clock3,
        trend: 'down',
    },
]

const tooltipStyle = {
    background: 'var(--popover)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    color: 'var(--popover-foreground)',
}

export function TaskOperationsDashboard() {
    return (
        <>
            <Header>
                <PageBreadcrumb
                    items={[
                        { title: '仪表盘', href: '/analysis/dashboards' },
                        { title: '任务运行分析' },
                    ]}
                />
                <ThemeSwitch />
                <ConfigDrawer />
                <ProfileDropdown />
            </Header>

            <Main fluid className='px-4 py-4 sm:px-6 lg:px-8 lg:py-5'>
                <div className='space-y-4'>
                    <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
                        {metrics.map((metric) => (
                            <Card key={metric.title}>
                                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                                    <CardTitle className='text-sm font-medium'>{metric.title}</CardTitle>
                                    <metric.icon className='size-4 text-muted-foreground' />
                                </CardHeader>
                                <CardContent>
                                    <div className='text-2xl font-bold tabular-nums'>{metric.value}</div>
                                    <div className='flex items-center gap-1 text-xs text-muted-foreground'>
                                        {metric.trend === 'up' && <TrendingUp className='size-3.5 text-emerald-600' />}
                                        {metric.trend === 'down' && <TrendingDown className='size-3.5 text-emerald-600' />}
                                        <span className={metric.trend === 'neutral' ? '' : 'font-medium text-emerald-600'}>
                                            {metric.change}
                                        </span>
                                        <span>{metric.description}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    <div className='grid gap-4 lg:grid-cols-3'>
                        <Card className='min-w-0 lg:col-span-2'>
                            <CardHeader className='flex-row items-start justify-between space-y-0'>
                                <div>
                                    <CardTitle>执行次数趋势</CardTitle>
                                    <CardDescription>最近 7 天成功与失败的任务执行次数</CardDescription>
                                </div>
                                <div className='flex items-center gap-4 text-xs text-muted-foreground'>
                                    <span className='flex items-center gap-1.5'><i className='size-2 rounded-full bg-blue-600' />成功</span>
                                    <span className='flex items-center gap-1.5'><i className='size-2 rounded-full bg-red-500' />失败</span>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <ResponsiveContainer width='100%' height={310}>
                                    <BarChart data={executionTrend} barGap={3}>
                                        <CartesianGrid vertical={false} stroke='var(--border)' />
                                        <XAxis dataKey='date' tickLine={false} axisLine={false} fontSize={12} />
                                        <YAxis tickLine={false} axisLine={false} fontSize={12} />
                                        <Tooltip cursor={{ fill: 'var(--muted)' }} contentStyle={tooltipStyle} />
                                        <Bar dataKey='success' name='成功' fill='#2563EB' radius={[3, 3, 0, 0]} />
                                        <Bar dataKey='failed' name='失败' fill='#EF4444' radius={[3, 3, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>

                        <Card className='min-w-0'>
                            <CardHeader>
                                <CardTitle>执行结果构成</CardTitle>
                                <CardDescription>最近 7 天共执行 405 次</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className='relative mx-auto h-[210px] max-w-[280px]'>
                                    <ResponsiveContainer width='100%' height='100%'>
                                        <PieChart>
                                            <Pie
                                                data={statusDistribution}
                                                dataKey='value'
                                                nameKey='name'
                                                innerRadius={66}
                                                outerRadius={88}
                                                paddingAngle={2}
                                                strokeWidth={0}
                                            >
                                                {statusDistribution.map((item) => (
                                                    <Cell key={item.name} fill={item.color} />
                                                ))}
                                            </Pie>
                                            <Tooltip contentStyle={tooltipStyle} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                    <div className='pointer-events-none absolute inset-0 flex flex-col items-center justify-center'>
                                        <span className='text-2xl font-bold tabular-nums'>405</span>
                                        <span className='text-xs text-muted-foreground'>执行总次数</span>
                                    </div>
                                </div>
                                <div className='grid grid-cols-3 divide-x border-t pt-4'>
                                    {statusDistribution.map((item) => (
                                        <div key={item.name} className='text-center'>
                                            <div className='text-lg font-semibold tabular-nums'>{item.value}</div>
                                            <div className='mt-1 flex items-center justify-center gap-1.5 text-xs text-muted-foreground'>
                                                <span className='size-2 rounded-full' style={{ backgroundColor: item.color }} />
                                                {item.name}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <div className='grid gap-4 lg:grid-cols-5'>
                        <Card className='min-w-0 lg:col-span-2'>
                            <CardHeader>
                                <CardTitle>执行成功率趋势</CardTitle>
                                <CardDescription>最近 7 天任务执行质量变化</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ResponsiveContainer width='100%' height={265}>
                                    <LineChart data={qualityTrend} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                                        <CartesianGrid vertical={false} stroke='var(--border)' />
                                        <XAxis dataKey='date' tickLine={false} axisLine={false} fontSize={12} />
                                        <YAxis
                                            domain={[80, 100]}
                                            tickLine={false}
                                            axisLine={false}
                                            fontSize={12}
                                            tickFormatter={(value) => `${value}%`}
                                        />
                                        <Tooltip
                                            contentStyle={tooltipStyle}
                                            formatter={(value) => [`${value}%`, '成功率']}
                                        />
                                        <Line
                                            type='monotone'
                                            dataKey='successRate'
                                            stroke='#2563EB'
                                            strokeWidth={2.5}
                                            dot={{ r: 3, fill: '#2563EB', strokeWidth: 0 }}
                                            activeDot={{ r: 5 }}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>

                        <Card className='lg:col-span-3'>
                            <CardHeader>
                                <CardTitle>任务执行排行</CardTitle>
                                <CardDescription>按最近 7 天执行次数排序</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className='grid grid-cols-[minmax(0,1fr)_64px_72px_72px] gap-3 border-b pb-2 text-xs text-muted-foreground'>
                                    <span>任务名称</span>
                                    <span className='text-end'>执行次数</span>
                                    <span className='text-end'>成功率</span>
                                    <span className='text-end'>平均耗时</span>
                                </div>
                                <div className='divide-y'>
                                    {taskRanking.map((task, index) => (
                                        <div
                                            key={task.name}
                                            className='grid grid-cols-[minmax(0,1fr)_64px_72px_72px] items-center gap-3 py-3.5 text-sm'
                                        >
                                            <div className='flex min-w-0 items-center gap-3'>
                                                <span className='flex size-7 shrink-0 items-center justify-center rounded bg-muted text-xs font-medium text-muted-foreground'>
                                                    {index + 1}
                                                </span>
                                                <span className='truncate font-medium'>{task.name}</span>
                                            </div>
                                            <span className='text-end tabular-nums'>{task.runs}</span>
                                            <span className='text-end tabular-nums'>{task.successRate}</span>
                                            <span className='text-end text-muted-foreground tabular-nums'>{task.duration}</span>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </Main>
        </>
    )
}