import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const data = [
  { name: '1月', total: 3100 },
  { name: '2月', total: 4200 },
  { name: '3月', total: 3600 },
  { name: '4月', total: 5100 },
  { name: '5月', total: 4700 },
  { name: '6月', total: 5900 },
  { name: '7月', total: 5400 },
  { name: '8月', total: 6300 },
  { name: '9月', total: 6800 },
  { name: '10月', total: 6200 },
  { name: '11月', total: 7100 },
  { name: '12月', total: 7480 },
]

const tooltipStyle = {
  background: 'var(--popover)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius)',
  color: 'var(--popover-foreground)',
}

export function Overview() {
  return (
    <ResponsiveContainer width='100%' height={300} minWidth={0}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -4, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke='var(--border)' />
        <XAxis
          dataKey='name'
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          direction='ltr'
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `¥${value / 1000}k`}
        />
        <Tooltip
          cursor={{ fill: 'var(--muted)' }}
          contentStyle={tooltipStyle}
          formatter={(value) => [
            `¥${Number(value).toLocaleString('zh-CN')}`,
            '收入',
          ]}
        />
        <Bar
          dataKey='total'
          name='收入'
          fill='#2563EB'
          radius={[4, 4, 0, 0]}
          maxBarSize={32}
        />
      </BarChart>
    </ResponsiveContainer>
  )
}
