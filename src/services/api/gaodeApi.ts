/**
 * Gaode (AMap) REST API client for traffic data.
 *
 * Uses axios with automatic retry and exponential backoff for resilience.
 * All requests go through a shared client instance with interceptors
 * that normalize error messages.
 */
import axios from 'axios'
import type { AxiosInstance, AxiosError } from 'axios'
import { API_CONFIG } from '../../utils/constants.ts'
import { env } from '../../config/env.ts'
import type { GaodeTrafficResponse } from '../../types/traffic.types.ts'

/** Creates a configured axios instance with error-normalizing interceptors */
function createApiClient(): AxiosInstance {
  const client = axios.create({
    baseURL: env.apiBaseUrl || API_CONFIG.baseUrl,
    timeout: API_CONFIG.timeout,
  })

  client.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      const message = error.response
        ? `API error: ${error.response.status} ${error.response.statusText}`
        : error.request
          ? 'Network error: No response received'
          : `Request error: ${error.message}`
      return Promise.reject(new Error(message))
    },
  )

  return client
}

const apiClient = createApiClient()

/**
 * Retries an async operation with exponential backoff.
 * Delay doubles on each attempt: baseDelay, baseDelay*2, baseDelay*4, etc.
 *
 * @param fn - Async function to retry
 * @param attempts - Maximum number of attempts (default: 3)
 * @param baseDelay - Initial delay in ms before first retry (default: 1000)
 * @returns The result of the first successful invocation
 * @throws The error from the final failed attempt
 */
async function withRetry<T>(
  fn: () => Promise<T>,
  attempts: number = API_CONFIG.retryAttempts,
  baseDelay: number = API_CONFIG.retryBaseDelay,
): Promise<T> {
  for (let i = 0; i < attempts; i++) {
    try {
      return await fn()
    } catch (error) {
      if (i === attempts - 1) throw error
      const delay = baseDelay * Math.pow(2, i)
      await new Promise((resolve) => setTimeout(resolve, delay))
    }
  }
  throw new Error('Retry attempts exhausted')
}

/**
 * Fetches real-time traffic status for a named road from Gaode's REST API.
 * Automatically retries on failure with exponential backoff.
 *
 * @param roadName - Highway identifier (e.g., "G1", "G2")
 * @param city - City context for the query. Defaults to "北京"
 * @returns Parsed Gaode traffic response with evaluation data
 * @throws Error if all retry attempts fail or API returns non-success status
 */
export async function fetchTrafficStatus(
  roadName: string,
  city: string = '北京',
): Promise<GaodeTrafficResponse> {
  return withRetry(async () => {
    const response = await apiClient.get<GaodeTrafficResponse>(
      '/traffic/status/road',
      {
        params: {
          key: env.amapKey,
          name: roadName,
          city,
          extensions: 'all',
        },
      },
    )
    if (response.data.status !== '1') {
      throw new Error(`Gaode API error: ${response.data.info}`)
    }
    return response.data
  })
}
