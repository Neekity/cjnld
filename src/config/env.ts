interface EnvConfig {
  readonly amapKey: string
  readonly amapSecurityCode: string
  readonly apiBaseUrl: string
  readonly trafficRefreshInterval: number
  readonly mapRefreshInterval: number
}

function getEnvVar(key: string, fallback?: string): string {
  const value = import.meta.env[key] as string | undefined
  if (value) return value
  if (fallback !== undefined) return fallback
  throw new Error(`Missing required environment variable: ${key}`)
}

export function getEnvConfig(): EnvConfig {
  return {
    amapKey: getEnvVar('VITE_AMAP_KEY', ''),
    amapSecurityCode: getEnvVar('VITE_AMAP_SECURITY_CODE', ''),
    apiBaseUrl: getEnvVar('VITE_API_BASE_URL', 'https://restapi.amap.com/v3'),
    trafficRefreshInterval: Number(getEnvVar('VITE_TRAFFIC_REFRESH_INTERVAL', '120000')),
    mapRefreshInterval: Number(getEnvVar('VITE_MAP_REFRESH_INTERVAL', '60000')),
  }
}

export const env = getEnvConfig()
