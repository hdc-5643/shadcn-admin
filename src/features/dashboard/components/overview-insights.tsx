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

const salesTrend = [
    { date: '12月5日', sales: 4280, orders: 182 },
    { date: '12月6日', sales: 5120, orders: 216 },
    { date: '12月7日', sales: 4860, orders: 203 },
    { date: '12月8日', sales: 6240, orders: 258 },
    { date: '12月9日', sales: 5780, orders: 241 },
    { date: '12月10日', sales: 6910, orders: 286 },
    { date: '12月11日', sales: 7480, orders: 312 },
]

const channelDistribution = [
    { name: '直接访问', value: 38, color: '#2563EB' },
    { name: '搜索引擎', value: 29, color: '#0EA5E9' },
    { name: '社交媒体', value: 21, color: '#F59E0B' },
    { name: '合作渠道', value: 12, color: '#10B981' },
]

const categorySales = [
    { name: '企业服务', value: 12840 },
    { name: '软件订阅', value: 10920 },
    { name: '数据服务', value: 8760 },
    { name: '技术支持', value: 6940 },
    { name: '增值服务', value: 4770 },
]

const tooltipStyle = {
    background: 'var(--popover)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    color: 'var(--popover-foreground)',
}

export function OverviewInsights() {
    return (
        <div className='grid gap-4 lg:grid-cols-3'>
            <Card className='min-w-0 lg:col-span-2'>
                <CardHeader className='flex-row items-start justify-between space-y-0'>
                    <div>
                        <CardTitle>销售趋势</CardTitle>
                        <CardDescription>最近 7 天销售额变化</CardDescription>
                    </div>
                    <div className='flex items-center gap-1.5 text-xs text-muted-foreground'>
                        <span className='size-2 rounded-full bg-blue-600' />
                        销售额
                    </div>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width='100%' height={300} minWidth={0}>
                        <LineChart
                            data={salesTrend}
                            margin={{ top: 8, right: 8, left: -4, bottom: 0 }}
                        >
                            <CartesianGrid vertical={false} stroke='var(--border)' />
                            <XAxis
                                dataKey='date'
                                tickLine={false}
                                axisLine={false}
                                fontSize={12}
                            />
                            <YAxis
                                tickLine={false}
                                axisLine={false}
                                fontSize={12}
                                tickFormatter={(value) => `¥${value / 1000}k`}
                            />
                            <Tooltip
                                contentStyle={tooltipStyle}
                                formatter={(value) => [
                                    `¥${Number(value).toLocaleString('zh-CN')}`,
                                    '销售额',
                                ]}
                            />
                            <Line
                                type='monotone'
                                dataKey='sales'
                                stroke='#2563EB'
                                strokeWidth={2.5}
                                dot={{ r: 3, fill: '#2563EB', strokeWidth: 0 }}
                                activeDot={{ r: 5 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>

            <Card className='min-w-0'>
                <CardHeader>
                    <CardTitle>流量来源</CardTitle>
                    <CardDescription>本月访问渠道占比</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className='relative mx-auto h-[200px] max-w-[280px]'>
                        <ResponsiveContainer width='100%' height='100%' minWidth={0}>
                            <PieChart>
                                <Pie
                                    data={channelDistribution}
                                    dataKey='value'
                                    nameKey='name'
                                    innerRadius={62}
                                    outerRadius={84}
                                    paddingAngle={2}
                                    strokeWidth={0}
                                >
                                    {channelDistribution.map((item) => (
                                        <Cell key={item.name} fill={item.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={tooltipStyle}
                                    formatter={(value) => [`${value}%`, '占比']}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className='pointer-events-none absolute inset-0 flex flex-col items-center justify-center'>
                            <span className='text-2xl font-bold tabular-nums'>100%</span>
                            <span className='text-xs text-muted-foreground'>全部流量</span>
                        </div>
                    </div>
                    <div className='grid grid-cols-2 gap-x-4 gap-y-3 border-t pt-4'>
                        {channelDistribution.map((item) => (
                            <div key={item.name} className='flex items-center justify-between'>
                                <span className='flex min-w-0 items-center gap-2 text-xs text-muted-foreground'>
                                    <span
                                        className='size-2 shrink-0 rounded-full'
                                        style={{ backgroundColor: item.color }}
                                    />
                                    <span className='truncate'>{item.name}</span>
                                </span>
                                <span className='text-sm font-medium tabular-nums'>
                                    {item.value}%
                                </span>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <Card className='min-w-0 lg:col-span-3'>
                <CardHeader>
                    <CardTitle>品类销售额</CardTitle>
                    <CardDescription>本月各业务品类销售表现</CardDescription>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width='100%' height={280} minWidth={0}>
                        <BarChart
                            data={categorySales}
                            layout='vertical'
                            margin={{ top: 0, right: 24, left: 4, bottom: 0 }}
                        >
                            <CartesianGrid horizontal={false} stroke='var(--border)' />
                            <XAxis
                                type='number'
                                tickLine={false}
                                axisLine={false}
                                fontSize={12}
                                tickFormatter={(value) => `¥${value / 1000}k`}
                            />
                            <YAxis
                                type='category'
                                dataKey='name'
                                width={72}
                                tickLine={false}
                                axisLine={false}
                                fontSize={12}
                            />
                            <Tooltip
                                cursor={{ fill: 'var(--muted)' }}
                                contentStyle={tooltipStyle}
                                formatter={(value) => [
                                    `¥${Number(value).toLocaleString('zh-CN')}`,
                                    '销售额',
                                ]}
                            />
                            <Bar
                                dataKey='value'
                                name='销售额'
                                fill='#2563EB'
                                radius={[0, 4, 4, 0]}
                                maxBarSize={28}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </div>
    )
}