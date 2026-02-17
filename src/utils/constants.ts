import type { HighwayInfo } from '../types/traffic.types.ts'

export const HIGHWAYS: ReadonlyArray<HighwayInfo> = [
  { id: 'G1', name: 'G1', fullName: 'G1 京哈高速', startCity: '北京', endCity: '哈尔滨' },
  { id: 'G2', name: 'G2', fullName: 'G2 京沪高速', startCity: '北京', endCity: '上海' },
  { id: 'G3', name: 'G3', fullName: 'G3 京台高速', startCity: '北京', endCity: '台北' },
  { id: 'G4', name: 'G4', fullName: 'G4 京港澳高速', startCity: '北京', endCity: '港澳' },
  { id: 'G5', name: 'G5', fullName: 'G5 京昆高速', startCity: '北京', endCity: '昆明' },
  { id: 'G6', name: 'G6', fullName: 'G6 京藏高速', startCity: '北京', endCity: '拉萨' },
  { id: 'G15', name: 'G15', fullName: 'G15 沈海高速', startCity: '沈阳', endCity: '海口' },
  { id: 'G25', name: 'G25', fullName: 'G25 长深高速', startCity: '长春', endCity: '深圳' },
] as const

export const TRAFFIC_STATUS_COLORS = {
  smooth: '#00b050',
  slow: '#ffcc00',
  congested: '#ff6600',
  blocked: '#ff0000',
} as const

export const TRAFFIC_STATUS_LABELS = {
  smooth: '畅通',
  slow: '缓行',
  congested: '拥堵',
  blocked: '严重拥堵',
} as const

export const API_CONFIG = {
  baseUrl: 'https://restapi.amap.com/v3',
  timeout: 10000,
  retryAttempts: 3,
  retryBaseDelay: 1000,
} as const

export const REFRESH_INTERVALS = {
  traffic: 120000,
  map: 60000,
} as const
