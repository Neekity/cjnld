import { useEffect, useRef, useState, useCallback } from 'react'

interface AutoRefreshOptions {
  /** Refresh interval in milliseconds. Default: 120000 (2 minutes) */
  readonly interval?: number
  /** Whether auto-refresh is enabled on mount. Default: true */
  readonly enabled?: boolean
}

interface AutoRefreshResult {
  /** ISO timestamp of the last successful refresh */
  readonly lastRefreshedAt: string | null
  /** Human-readable relative time string (e.g., "just now", "2 minutes ago") */
  readonly relativeTime: string
  /** Whether auto-refresh is currently active */
  readonly isAutoRefreshOn: boolean
  /** Toggle auto-refresh on/off */
  readonly toggleAutoRefresh: () => void
  /** Manually trigger a refresh */
  readonly triggerRefresh: () => void
}

/**
 * Formats an ISO timestamp into a human-readable relative time string.
 * Returns "just now" for <60s, "X minutes ago" for <60m, "X hours ago" otherwise.
 */
function formatRelativeTime(isoString: string | null): string {
  if (!isoString) return '--'

  const now = Date.now()
  const then = new Date(isoString).getTime()
  const diffMs = now - then

  if (diffMs < 0) return 'just now'

  const seconds = Math.floor(diffMs / 1000)
  if (seconds < 60) return 'just now'

  const minutes = Math.floor(seconds / 60)
  if (minutes === 1) return '1 minute ago'
  if (minutes < 60) return `${minutes} minutes ago`

  const hours = Math.floor(minutes / 60)
  if (hours === 1) return '1 hour ago'
  return `${hours} hours ago`
}

/**
 * Hook that manages auto-refresh with configurable interval.
 * Provides relative timestamp display and pause/resume controls.
 *
 * @param onRefresh - Async callback invoked on each refresh cycle
 * @param options - Configuration for interval and initial enabled state
 */
export function useAutoRefresh(
  onRefresh: () => Promise<void> | void,
  options: AutoRefreshOptions = {},
): AutoRefreshResult {
  const { interval = 120_000, enabled = true } = options

  const [lastRefreshedAt, setLastRefreshedAt] = useState<string | null>(null)
  const [relativeTime, setRelativeTime] = useState('--')
  const [isAutoRefreshOn, setIsAutoRefreshOn] = useState(enabled)

  const onRefreshRef = useRef(onRefresh)
  onRefreshRef.current = onRefresh

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const doRefresh = useCallback(async () => {
    await onRefreshRef.current()
    const now = new Date().toISOString()
    setLastRefreshedAt(now)
    setRelativeTime('just now')
  }, [])

  // Auto-refresh interval
  useEffect(() => {
    if (!isAutoRefreshOn) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
      return
    }

    intervalRef.current = setInterval(doRefresh, interval)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [isAutoRefreshOn, interval, doRefresh])

  // Update relative time display every 30 seconds
  useEffect(() => {
    tickRef.current = setInterval(() => {
      setRelativeTime(formatRelativeTime(lastRefreshedAt))
    }, 30_000)

    return () => {
      if (tickRef.current) {
        clearInterval(tickRef.current)
        tickRef.current = null
      }
    }
  }, [lastRefreshedAt])

  const toggleAutoRefresh = useCallback(() => {
    setIsAutoRefreshOn((prev) => !prev)
  }, [])

  const triggerRefresh = useCallback(() => {
    doRefresh()
  }, [doRefresh])

  return {
    lastRefreshedAt,
    relativeTime,
    isAutoRefreshOn,
    toggleAutoRefresh,
    triggerRefresh,
  }
}
