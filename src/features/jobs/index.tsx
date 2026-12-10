import { useEffect, useState } from 'react'
import { AlertCircle, LoaderCircle } from 'lucide-react'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { ThemeSwitch } from '@/components/theme-switch'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { JobsTable } from './components/jobs-table'
import { type Job, type JobListResponse } from './data/schema'

export function Jobs() {
    const [jobs, setJobs] = useState<Job[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [reloadKey, setReloadKey] = useState(0)

    useEffect(() => {
        const controller = new AbortController()

        async function loadJobs() {
            setIsLoading(true)
            setError(null)

            try {
                const response = await fetch('/api/v1/jobs', {
                    signal: controller.signal,
                })
                if (!response.ok) {
                    throw new Error(`接口请求失败（${response.status}）`)
                }

                const data = (await response.json()) as JobListResponse
                setJobs(data.items)
            } catch (requestError) {
                if (requestError instanceof DOMException && requestError.name === 'AbortError') {
                    return
                }
                setError(
                    requestError instanceof Error ? requestError.message : '清单加载失败'
                )
            } finally {
                if (!controller.signal.aborted) setIsLoading(false)
            }
        }

        void loadJobs()
        return () => controller.abort()
    }, [reloadKey])

    return (
        <>
            <Header fixed>
                <div className='me-auto' />
                <ThemeSwitch />
                <ConfigDrawer />
                <ProfileDropdown />
            </Header>

            <Main className='flex flex-1 flex-col gap-4 sm:gap-6'>
                <div>
                    <div>
                        <h2 className='text-2xl font-bold tracking-tight'>任务</h2>
                        <p className='text-muted-foreground'>
                            查看 FastAPI 中配置的查询任务及其运行状态。
                        </p>
                    </div>
                </div>

                {isLoading ? (
                    <div className='flex min-h-64 items-center justify-center rounded-md border'>
                        <LoaderCircle className='me-2 size-5 animate-spin' />
                        正在加载任务...
                    </div>
                ) : error ? (
                    <Alert variant='destructive'>
                        <AlertCircle />
                        <AlertTitle>无法加载任务</AlertTitle>
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                ) : (
                    <JobsTable
                        data={jobs}
                        isRefreshing={isLoading}
                        onRefresh={() => setReloadKey((value) => value + 1)}
                    />
                )}
            </Main>
        </>
    )
}
