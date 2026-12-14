import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import {
  type Job,
  type TriggerType,
  type UpdateScheduleRequest,
} from '../data/schema'

function parseParameters(value: string) {
  const parsed: unknown = JSON.parse(value)
  if (!parsed || Array.isArray(parsed) || typeof parsed !== 'object') {
    throw new Error('参数必须是 JSON 对象')
  }
  return parsed as Record<string, unknown>
}

type ParametersDialogProps = {
  job: Job | null
  open: boolean
  canManage: boolean
  isSaving: boolean
  onOpenChange: (open: boolean) => void
  onApply: (parameters: Record<string, unknown>) => void
  onSave: (job: Job, parameters: Record<string, unknown>) => void
}

export function ParametersDialog({
  job,
  open,
  canManage,
  isSaving,
  onOpenChange,
  onApply,
  onSave,
}: ParametersDialogProps) {
  const [value, setValue] = useState(() =>
    JSON.stringify(job?.parameterDefaults ?? {}, null, 2)
  )
  const [error, setError] = useState<string | null>(null)

  function getParameters() {
    try {
      const parameters = parseParameters(value)
      setError(null)
      return parameters
    } catch (parseError) {
      setError(parseError instanceof Error ? parseError.message : '参数格式错误')
      return null
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>任务参数</DialogTitle>
          <DialogDescription>
            {job?.name}。应用后，本页后续执行将使用这组参数。
          </DialogDescription>
        </DialogHeader>
        <div className='space-y-2'>
          <Label htmlFor='job-parameters'>JSON 参数</Label>
          <Textarea
            id='job-parameters'
            className='min-h-64 font-mono'
            value={value}
            onChange={(event) => setValue(event.target.value)}
          />
          {error && <p className='text-sm text-destructive'>{error}</p>}
        </div>
        <DialogFooter>
          {canManage && (
            <Button
              variant='outline'
              disabled={!job || isSaving}
              onClick={() => {
                const parameters = getParameters()
                if (job && parameters) onSave(job, parameters)
              }}
            >
              保存默认参数
            </Button>
          )}
          <Button
            disabled={isSaving}
            onClick={() => {
              const parameters = getParameters()
              if (parameters) onApply(parameters)
            }}
          >
            应用
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

type ScheduleDialogProps = {
  job: Job | null
  open: boolean
  parameters: Record<string, unknown>
  isSaving: boolean
  onOpenChange: (open: boolean) => void
  onSave: (job: Job, schedule: UpdateScheduleRequest) => void
  onPause: (job: Job) => void
  onResume: (job: Job) => void
  onCancel: (job: Job) => void
}

export function ScheduleDialog({
  job,
  open,
  parameters,
  isSaving,
  onOpenChange,
  onSave,
  onPause,
  onResume,
  onCancel,
}: ScheduleDialogProps) {
  const schedule = job?.schedule
  const [enabled, setEnabled] = useState(schedule?.enabled ?? true)
  const [triggerType, setTriggerType] = useState<TriggerType>(
    schedule?.triggerType ?? 'cron'
  )
  const [runAt, setRunAt] = useState(
    typeof schedule?.triggerConfig.runAt === 'string'
      ? schedule.triggerConfig.runAt.slice(0, 16)
      : ''
  )
  const [every, setEvery] = useState(
    typeof schedule?.triggerConfig.every === 'number'
      ? schedule.triggerConfig.every
      : 5
  )
  const [unit, setUnit] = useState(
    typeof schedule?.triggerConfig.unit === 'string'
      ? schedule.triggerConfig.unit
      : 'minutes'
  )
  const [cronExpression, setCronExpression] = useState(
    typeof schedule?.triggerConfig.expression === 'string'
      ? schedule.triggerConfig.expression
      : '0 9 * * *'
  )
  const [misfireGraceTime, setMisfireGraceTime] = useState(
    schedule?.misfireGraceTime ?? 60
  )
  const [coalesce, setCoalesce] = useState(schedule?.coalesce ?? true)
  const [maxInstances, setMaxInstances] = useState(
    schedule?.maxInstances ?? 1
  )
  const [jitter, setJitter] = useState(schedule?.jitter ?? 0)

  function triggerConfig() {
    if (triggerType === 'date') return { runAt }
    if (triggerType === 'interval') return { every, unit }
    return { expression: cronExpression }
  }

  const invalidTrigger =
    (triggerType === 'date' && !runAt) ||
    (triggerType === 'interval' && every < 1) ||
    (triggerType === 'cron' && !cronExpression.trim())

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-h-[90vh] overflow-y-auto sm:max-w-2xl'>
        <DialogHeader>
          <DialogTitle>定时设置</DialogTitle>
          <DialogDescription>
            {job?.name}。配置会立即生效，不需要重启调度器。
          </DialogDescription>
        </DialogHeader>
        <div className='space-y-5'>
          <div className='flex items-center justify-between rounded-md border p-3'>
            <div>
              <Label htmlFor='schedule-enabled'>启用定时</Label>
              <p className='text-sm text-muted-foreground'>关闭后保留配置但暂停执行。</p>
            </div>
            <Switch
              id='schedule-enabled'
              checked={enabled}
              onCheckedChange={setEnabled}
            />
          </div>

          <div className='space-y-2'>
            <Label>触发方式</Label>
            <Select
              value={triggerType}
              onValueChange={(value) => setTriggerType(value as TriggerType)}
            >
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value='date'>指定时间执行一次</SelectItem>
                <SelectItem value='interval'>固定间隔</SelectItem>
                <SelectItem value='cron'>Cron 表达式</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {triggerType === 'date' && (
            <div className='space-y-2'>
              <Label htmlFor='schedule-run-at'>执行时间</Label>
              <Input
                id='schedule-run-at'
                type='datetime-local'
                value={runAt}
                onChange={(event) => setRunAt(event.target.value)}
              />
            </div>
          )}

          {triggerType === 'interval' && (
            <div className='grid grid-cols-2 gap-3'>
              <div className='space-y-2'>
                <Label htmlFor='schedule-every'>间隔数值</Label>
                <Input
                  id='schedule-every'
                  type='number'
                  min={1}
                  value={every}
                  onChange={(event) => setEvery(Number(event.target.value))}
                />
              </div>
              <div className='space-y-2'>
                <Label>单位</Label>
                <Select value={unit} onValueChange={setUnit}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value='seconds'>秒</SelectItem>
                    <SelectItem value='minutes'>分钟</SelectItem>
                    <SelectItem value='hours'>小时</SelectItem>
                    <SelectItem value='days'>天</SelectItem>
                    <SelectItem value='weeks'>周</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {triggerType === 'cron' && (
            <div className='space-y-2'>
              <Label htmlFor='schedule-cron'>Cron 表达式</Label>
              <Input
                id='schedule-cron'
                className='font-mono'
                placeholder='分 时 日 月 周，例如 0 9 * * *'
                value={cronExpression}
                onChange={(event) => setCronExpression(event.target.value)}
              />
              <p className='text-xs text-muted-foreground'>使用标准 5 段 crontab，时区为 Asia/Shanghai。</p>
            </div>
          )}

          <div className='space-y-3 rounded-md border p-4'>
            <div className='font-medium'>高级配置</div>
            <div className='grid grid-cols-1 gap-3 sm:grid-cols-3'>
              <div className='space-y-2'>
                <Label htmlFor='schedule-misfire'>错过宽限（秒）</Label>
                <Input id='schedule-misfire' type='number' min={1} max={86400} value={misfireGraceTime} onChange={(event) => setMisfireGraceTime(Number(event.target.value))} />
              </div>
              <div className='space-y-2'>
                <Label htmlFor='schedule-max-instances'>最大并发</Label>
                <Input id='schedule-max-instances' type='number' min={1} max={10} value={maxInstances} onChange={(event) => setMaxInstances(Number(event.target.value))} />
              </div>
              <div className='space-y-2'>
                <Label htmlFor='schedule-jitter'>随机延迟（秒）</Label>
                <Input id='schedule-jitter' type='number' min={0} max={3600} value={jitter} onChange={(event) => setJitter(Number(event.target.value))} />
              </div>
            </div>
            <div className='flex items-center justify-between'>
              <div>
                <Label htmlFor='schedule-coalesce'>合并错过的执行</Label>
                <p className='text-sm text-muted-foreground'>多个错过时间点只补执行一次。</p>
              </div>
              <Switch id='schedule-coalesce' checked={coalesce} onCheckedChange={setCoalesce} />
            </div>
          </div>
        </div>
        <DialogFooter className='gap-2 sm:justify-between'>
          <div className='flex gap-2'>
            {schedule?.configured && (
              <>
                <Button
                  type='button'
                  variant='outline'
                  disabled={!job || isSaving}
                  onClick={() => job && (schedule.enabled ? onPause(job) : onResume(job))}
                >
                  {schedule.enabled ? '暂停定时' : '恢复定时'}
                </Button>
                <Button
                  type='button'
                  variant='destructive'
                  disabled={!job || isSaving}
                  onClick={() => {
                    if (job && window.confirm('确认取消该任务的定时配置？执行历史不会被删除。')) {
                      onCancel(job)
                    }
                  }}
                >
                  取消定时
                </Button>
              </>
            )}
          </div>
          <Button
            disabled={!job || isSaving || invalidTrigger}
            onClick={() => {
              if (!job) return
              onSave(job, {
                enabled,
                triggerType,
                triggerConfig: triggerConfig(),
                timezone: 'Asia/Shanghai',
                parameters,
                misfireGraceTime,
                coalesce,
                maxInstances,
                jitter,
              })
            }}
          >
            保存定时
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
