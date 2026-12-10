import { CalendarClock, CalendarOff, CircleCheck, CircleX } from 'lucide-react'

export const scheduleStatuses = [
    {
        label: '已启用',
        value: 'enabled' as const,
        icon: CalendarClock,
    },
    {
        label: '未启用',
        value: 'disabled' as const,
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
