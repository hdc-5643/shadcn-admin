import z from 'zod'
import { createFileRoute } from '@tanstack/react-router'
import { executionStatuses, scheduleStatuses } from '@/features/jobs/data/data'
import { Jobs } from '@/features/jobs'

const jobsSearchSchema = z.object({
    page: z.number().optional().catch(1),
    pageSize: z.number().optional().catch(10),
    schedule: z
        .array(z.enum(scheduleStatuses.map((status) => status.value)))
        .optional()
        .catch([]),
    execution: z
        .array(z.enum(executionStatuses.map((status) => status.value)))
        .optional()
        .catch([]),
})

export const Route = createFileRoute('/_authenticated/jobs/')({
    validateSearch: jobsSearchSchema,
    component: Jobs,
})
