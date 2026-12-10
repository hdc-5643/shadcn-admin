export type JobExecutionStatus = 'success' | 'failed'

export type JobSchedule = {
    enabled: boolean
    day: number
    hour: number
    minute: number
    timezone: string
    nextRunAt: string | null
}

export type LastExecution = {
    status: JobExecutionStatus
    rowCount: number
    startedAt: string
    durationMs: number
    errorMessage: string | null
}

export type Job = {
    id: number
    name: string
    description: string
    category: string
    parameterDefaults: Record<string, unknown>
    schedule: JobSchedule
    lastExecution: LastExecution | null
}

export type JobListResponse = {
    items: Job[]
}
