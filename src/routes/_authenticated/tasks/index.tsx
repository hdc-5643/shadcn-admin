import z from 'zod'
import { createFileRoute } from '@tanstack/react-router'
import { executionStatuses, scheduleStatuses } from '@/features/jobs/data/data'
import { Jobs } from '@/features/jobs'

const tasksSearchSchema = z.object({
  page: z.number().optional().catch(1),
  pageSize: z.number().optional().catch(10),
  schedule: z
    .enum(scheduleStatuses.map((status) => status.value))
    .optional()
    .catch(undefined),
  execution: z
    .enum(executionStatuses.map((status) => status.value))
    .optional()
    .catch(undefined),
})

export const Route = createFileRoute('/_authenticated/tasks/')({
  validateSearch: tasksSearchSchema,
  component: Jobs,
})
