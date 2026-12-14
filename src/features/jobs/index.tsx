import { useCallback, useEffect, useState } from 'react'
import axios from 'axios'
import { AlertCircle, LoaderCircle } from 'lucide-react'
import { toast } from 'sonner'
import { apiClient } from '@/lib/api-client'
import { useAuthStore } from '@/stores/auth-store'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { PageBreadcrumb } from '@/components/layout/page-breadcrumb'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { ThemeSwitch } from '@/components/theme-switch'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import {
  ParametersDialog,
  ScheduleDialog,
} from './components/job-operation-dialogs'
import { JobsTable } from './components/jobs-table'
import {
  type ExecuteJobResponse,
  type Job,
  type JobListResponse,
  type UpdateScheduleRequest,
} from './data/schema'

function getErrorMessage(error: unknown, fallback: string) {
  if (axios.isAxiosError<{ detail?: string }>(error)) {
    return error.response?.data?.detail ?? error.message
  }
  return error instanceof Error ? error.message : fallback
}

export function Jobs() {
  const user = useAuthStore((state) => state.auth.user)
  const [jobs, setJobs] = useState<Job[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [executingJobId, setExecutingJobId] = useState<number | null>(null)
  const [selectedJob, setSelectedJob] = useState<Job | null>(null)
  const [parametersOpen, setParametersOpen] = useState(false)
  const [scheduleOpen, setScheduleOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [parametersByJob, setParametersByJob] = useState<
    Record<number, Record<string, unknown>>
  >({})

  const loadJobs = useCallback(async (signal?: AbortSignal) => {
    setIsLoading(true)
    setError(null)

    try {
      const { data } = await apiClient.get<JobListResponse>('/jobs', { signal })
      setJobs(data.items)
      setParametersByJob((current) => {
        const next = { ...current }
        for (const job of data.items) {
          if (!(job.id in next)) next[job.id] = job.parameterDefaults
        }
        return next
      })
    } catch (requestError) {
      if (axios.isCancel(requestError)) return
      setError(getErrorMessage(requestError, '任务加载失败'))
    } finally {
      if (!signal?.aborted) setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    const timeoutId = window.setTimeout(() => {
      void loadJobs(controller.signal)
    }, 0)
    return () => {
      window.clearTimeout(timeoutId)
      controller.abort()
    }
  }, [loadJobs])

  async function executeJob(job: Job) {
    setExecutingJobId(job.id)
    try {
      const { data } = await apiClient.post<ExecuteJobResponse>(
        `/jobs/${job.id}/execute`,
        { parameters: parametersByJob[job.id] ?? job.parameterDefaults }
      )
      toast.success(`任务执行成功，共返回 ${data.rowCount} 行`)
    } catch (requestError) {
      toast.error(getErrorMessage(requestError, '任务执行失败'))
    } finally {
      setExecutingJobId(null)
      await loadJobs()
    }
  }

  async function saveSchedule(job: Job, schedule: UpdateScheduleRequest) {
    setIsSaving(true)
    try {
      await apiClient.put(`/jobs/${job.id}/schedule`, schedule)
      toast.success('定时设置已保存')
      setScheduleOpen(false)
      await loadJobs()
    } catch (requestError) {
      toast.error(getErrorMessage(requestError, '定时设置保存失败'))
    } finally {
      setIsSaving(false)
    }
  }

  async function changeScheduleState(
    job: Job,
    action: 'pause' | 'resume' | 'cancel'
  ) {
    setIsSaving(true)
    try {
      if (action === 'cancel') {
        await apiClient.delete(`/jobs/${job.id}/schedule`)
        toast.success('定时配置已取消，执行历史已保留')
      } else {
        await apiClient.post(`/jobs/${job.id}/schedule/${action}`)
        toast.success(action === 'pause' ? '定时已暂停' : '定时已恢复')
      }
      setScheduleOpen(false)
      await loadJobs()
    } catch (requestError) {
      toast.error(getErrorMessage(requestError, '定时状态更新失败'))
    } finally {
      setIsSaving(false)
    }
  }

  async function saveDefaultParameters(
    job: Job,
    parameters: Record<string, unknown>
  ) {
    setIsSaving(true)
    try {
      await apiClient.patch(`/jobs/definitions/${job.id}`, {
        default_parameters: parameters,
      })
      setParametersByJob((current) => ({ ...current, [job.id]: parameters }))
      toast.success('默认参数已保存')
      setParametersOpen(false)
      await loadJobs()
    } catch (requestError) {
      toast.error(getErrorMessage(requestError, '默认参数保存失败'))
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <>
      <Header fixed>
        <PageBreadcrumb items={[{ title: '任务' }]} />
        <ThemeSwitch />
        <ConfigDrawer />
        <ProfileDropdown />
      </Header>

      <Main className='flex flex-1 flex-col gap-4 sm:gap-6'>
        {isLoading && jobs.length === 0 ? (
          <div className='flex min-h-64 items-center justify-center rounded-md border'>
            <LoaderCircle className='me-2 size-5 animate-spin' />
            正在加载任务...
          </div>
        ) : error && jobs.length === 0 ? (
          <Alert variant='destructive'>
            <AlertCircle />
            <AlertTitle>无法加载任务</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        ) : (
          <JobsTable
            data={jobs}
            isRefreshing={isLoading}
            executingJobId={executingJobId}
            canManage={user?.role === 'admin'}
            onRefresh={() => void loadJobs()}
            onExecute={(job) => void executeJob(job)}
            onSchedule={(job) => {
              setSelectedJob(job)
              setScheduleOpen(true)
            }}
            onParameters={(job) => {
              setSelectedJob({
                ...job,
                parameterDefaults:
                  parametersByJob[job.id] ?? job.parameterDefaults,
              })
              setParametersOpen(true)
            }}
          />
        )}
      </Main>

      <ParametersDialog
        key={`parameters-${selectedJob?.id ?? 'none'}-${parametersOpen}`}
        job={selectedJob}
        open={parametersOpen}
        canManage={user?.role === 'admin'}
        isSaving={isSaving}
        onOpenChange={setParametersOpen}
        onApply={(parameters) => {
          if (!selectedJob) return
          setParametersByJob((current) => ({
            ...current,
            [selectedJob.id]: parameters,
          }))
          setParametersOpen(false)
          toast.success('参数已应用到本页后续执行')
        }}
        onSave={(job, parameters) =>
          void saveDefaultParameters(job, parameters)
        }
      />
      <ScheduleDialog
        key={`schedule-${selectedJob?.id ?? 'none'}-${scheduleOpen}`}
        job={selectedJob}
        open={scheduleOpen}
        parameters={
          selectedJob
            ? (parametersByJob[selectedJob.id] ?? selectedJob.parameterDefaults)
            : {}
        }
        isSaving={isSaving}
        onOpenChange={setScheduleOpen}
        onSave={(job, schedule) => void saveSchedule(job, schedule)}
        onPause={(job) => void changeScheduleState(job, 'pause')}
        onResume={(job) => void changeScheduleState(job, 'resume')}
        onCancel={(job) => void changeScheduleState(job, 'cancel')}
      />
    </>
  )
}
