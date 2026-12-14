export type JobExecutionStatus = 'success' | 'failed'

export type TriggerType = 'date' | 'interval' | 'cron'

export type JobSchedule = {
    configured: boolean
    enabled: boolean
    triggerType: TriggerType | null
    triggerConfig: Record<string, unknown>
    timezone: string
    parameters: Record<string, unknown>
    misfireGraceTime: number
    coalesce: boolean
    maxInstances: number
    jitter: number
    summary: string | null
    nextRunAt: string | null
}

export type LastExecution = {
    status: JobExecutionStatus
    rowCount: number
    startedAt: string
    finishedAt: string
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

export type ExecuteJobResponse = {
    executionId: string
    status: JobExecutionStatus
    rowCount: number
    startedAt: string
    finishedAt: string
    durationMs: number
}

export type UpdateScheduleRequest = {
    enabled: boolean
    triggerType: TriggerType
    triggerConfig: Record<string, unknown>
    timezone: string
    parameters: Record<string, unknown>
    misfireGraceTime: number
    coalesce: boolean
    maxInstances: number
    jitter: number
}
