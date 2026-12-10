import {
    Activity,
    CheckCircle2,
    Clock3,
    Rows3,
} from 'lucide-react'
import {
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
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
    { name: '成功', value: 372, color: 'var(--chart-2)' },
    { name: '失败', value: 25, color: 'var(--destructive)' },
    { name: '运行中', value: 8, color: 'var(--chart-4)' },
]

const taskRanking = [
    { name: '销售日报同步', runs: 96, successRate: '99.0%' },
    { name: '客户数据更新', runs: 84, successRate: '97.6%' },
    { name: '飞书多维表推送', runs: 72, successRate: '98.6%' },
    { name: '库存预警检查', runs: 63, successRate: '95.2%' },
    { name: '经营指标汇总', runs: 52, successRate: '100%' },
]

const metrics = [
    {
        title: '任务总数',
        value: '24',
        description: '其中 21 个已启用',
        icon: Rows3,
    },
    {
        title: '今日执行',
        value: '70',
        description: '较昨日增加 6 次',
        icon: Activity,
    },
    {
        title: '执行成功率',
        value: '97.1%',
        description: '较上周提高 1.8%',
        icon: CheckCircle2,
    },
    {
        title: '平均耗时',
        value: '1.8 秒',
        description: '较上周缩短 0.3 秒',
        icon: Clock3,
    },
]

export function TaskOperationsDashboard() {
    return (
        <>
            <Header>
                <div className='me-auto' />
                <ThemeSwitch />
                <ConfigDrawer />
                <ProfileDropdown />
            </Header>

            <Main className='space-y-4'>
                <div>
                    <h1 className='text-2xl font-bold tracking-tight'>任务运行监控</h1>
                    <p className='text-muted-foreground'>最近 7 天任务执行情况与运行质量。</p>
                </div>

                <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
                    {metrics.map((metric) => (
                        <Card key={metric.title}>
                            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                                <CardTitle className='text-sm font-medium'>{metric.title}</CardTitle>
                                <metric.icon className='size-4 text-muted-foreground' />
                            </CardHeader>
                            <CardContent>
                                <div className='text-2xl font-bold'>{metric.value}</div>
                                <p className='text-xs text-muted-foreground'>{metric.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className='grid gap-4 lg:grid-cols-7'>
                    <Card className='lg:col-span-4'>
                        <CardHeader>
                            <CardTitle>执行趋势</CardTitle>
                            <CardDescription>每日成功与失败的执行次数</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ResponsiveContainer width='100%' height={320}>
                                <BarChart data={executionTrend}>
                                    <CartesianGrid vertical={false} stroke='var(--border)' />
                                    <XAxis
                                        dataKey='date'
                                        tickLine={false}
                                        axisLine={false}
                                        fontSize={12}
                                    />
                                    <YAxis tickLine={false} axisLine={false} fontSize={12} />
                                    <Tooltip
                                        cursor={{ fill: 'var(--muted)' }}
                                        contentStyle={{
                                            background: 'var(--popover)',
                                            border: '1px solid var(--border)',
                                            borderRadius: 'var(--radius)',
                                            color: 'var(--popover-foreground)',
                                        }}
                                    />
                                    <Bar
                                        dataKey='success'
                                        name='成功'
                                        stackId='executions'
                                        fill='var(--chart-2)'
                                    />
                                    <Bar
                                        dataKey='failed'
                                        name='失败'
                                        stackId='executions'
                                        fill='var(--destructive)'
                                        radius={[4, 4, 0, 0]}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>

                    <Card className='lg:col-span-3'>
                        <CardHeader>
                            <CardTitle>运行状态</CardTitle>
                            <CardDescription>最近 7 天共执行 405 次</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ResponsiveContainer width='100%' height={240}>
                                <PieChart>
                                    <Pie
                                        data={statusDistribution}
                                        dataKey='value'
                                        nameKey='name'
                                        innerRadius={58}
                                        outerRadius={88}
                                        paddingAngle={3}
                                    >
                                        {statusDistribution.map((item) => (
                                            <Cell key={item.name} fill={item.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{
                                            background: 'var(--popover)',
                                            border: '1px solid var(--border)',
                                            borderRadius: 'var(--radius)',
                                            color: 'var(--popover-foreground)',
                                        }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className='grid grid-cols-3 gap-2'>
                                {statusDistribution.map((item) => (
                                    <div key={item.name} className='text-center'>
                                        <div className='text-lg font-semibold'>{item.value}</div>
                                        <div className='flex items-center justify-center gap-1.5 text-xs text-muted-foreground'>
                                            <span
                                                className='size-2 rounded-full'
                                                style={{ backgroundColor: item.color }}
                                            />
                                            {item.name}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>任务执行排行</CardTitle>
                        <CardDescription>按最近 7 天执行次数排序</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className='space-y-4'>
                            {taskRanking.map((task, index) => (
                                <div key={task.name} className='flex items-center gap-4'>
                                    <div className='flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-sm font-medium'>
                                        {index + 1}
                                    </div>
                                    <div className='min-w-0 flex-1'>
                                        <div className='truncate font-medium'>{task.name}</div>
                                        <div className='mt-1 h-2 overflow-hidden rounded-full bg-muted'>
                                            <div
                                                className='h-full rounded-full bg-primary'
                                                style={{ width: `${task.runs}%` }}
                                            />
                                        </div>
                                    </div>
                                    <div className='w-20 text-end text-sm tabular-nums'>{task.runs} 次</div>
                                    <div className='w-20 text-end text-sm text-muted-foreground tabular-nums'>
                                        {task.successRate}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </Main>
        </>
    )
}