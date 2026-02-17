import { useEffect, useCallback } from 'react'
import { useTrafficStore, parseTrafficStatus } from '../stores/trafficStore.ts'
import { fetchTrafficStatus } from '../services/api/gaodeApi.ts'
import { HIGHWAYS } from '../utils/constants.ts'
import type { HighwayTraffic } from '../types/traffic.types.ts'

/**
 * Hook that provides traffic data fetching logic.
 * Fetches data for all configured highways via Promise.allSettled
 * so partial failures don't block successful results.
 *
 * Note: This hook performs an initial fetch on mount but does NOT
 * set up auto-refresh. Use useAutoRefresh for periodic polling.
 */
export function useTrafficData() {
  const { setHighways, setLoading, setError } = useTrafficStore()

  const fetchAllTraffic = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const results = await Promise.allSettled(
        HIGHWAYS.map(async (highway): Promise<HighwayTraffic> => {
          const response = await fetchTrafficStatus(highway.name)
          const evaluation = response.trafficinfo?.evaluation
          const statusCode = evaluation?.status

          return {
            highway,
            condition: {
              status: parseTrafficStatus(statusCode),
              speed: estimateSpeed(statusCode),
              congestionIndex: estimateCongestionIndex(statusCode),
            },
            updatedAt: new Date().toISOString(),
          }
        }),
      )

      const successful = results
        .filter(
          (r): r is PromiseFulfilledResult<HighwayTraffic> =>
            r.status === 'fulfilled',
        )
        .map((r) => r.value)

      const failed = results.filter((r) => r.status === 'rejected')

      if (successful.length > 0) {
        setHighways(successful)
      }

      if (failed.length > 0 && successful.length === 0) {
        setError('Failed to fetch traffic data for all highways')
      } else if (failed.length > 0) {
        setError(`Failed to fetch ${failed.length} of ${HIGHWAYS.length} highways`)
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error'
      setError(`Traffic data fetch failed: ${message}`)
    } finally {
      setLoading(false)
    }
  }, [setHighways, setLoading, setError])

  // Initial fetch on mount
  useEffect(() => {
    fetchAllTraffic()
  }, [fetchAllTraffic])

  return { refresh: fetchAllTraffic }
}

function estimateSpeed(statusCode: string | undefined): number {
  switch (statusCode) {
    case '1': return 100
    case '2': return 60
    case '3': return 30
    case '4': return 10
    default: return 80
  }
}

function estimateCongestionIndex(statusCode: string | undefined): number {
  switch (statusCode) {
    case '1': return 1.0
    case '2': return 1.5
    case '3': return 2.0
    case '4': return 3.0
    default: return 1.2
  }
}
