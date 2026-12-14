import { CalendarClock, CalendarOff, CircleCheck, CircleX } from 'lucide-react'

export const scheduleStatuses = [
    {
        label: '运行中',
        value: 'enabled' as const,
        icon: CalendarClock,
    },
    {
        label: '已暂停',
        value: 'paused' as const,
        icon: CalendarOff,
    },
    {
        label: '未配置',
        value: 'unconfigured' as const,
        icon: CalendarOff,
    },
]

export const executionStatuses = [
    {
        label: '执行成功',
        value: 'success' as const,
        icon: CircleCheck,
    },
    {
        label: '执行失败',
        value: 'failed' as const,
        icon: CircleX,
    },
    {
        label: '尚未执行',
        value: 'never' as const,
        icon: CalendarOff,
    },
]
