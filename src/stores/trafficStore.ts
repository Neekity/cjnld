/**
 * Traffic state management using Zustand.
 *
 * Manages highway traffic data, selection filters, and computed statistics.
 * All state updates are immutable — arrays are replaced, never mutated.
 */
import { create } from 'zustand'
import type { TrafficStore, HighwayTraffic, TrafficStatus } from '../types/traffic.types.ts'
import { HIGHWAYS } from '../utils/constants.ts'

/**
 * Computes aggregate statistics from the current highway traffic data.
 * Returns zeroed stats when the array is empty.
 */
function computeStats(highways: ReadonlyArray<HighwayTraffic>) {
  if (highways.length === 0) {
    return {
      totalHighways: 0,
      congestionPercent: 0,
      averageSpeed: 0,
      lastUpdate: null,
    }
  }

  const congestedCount = highways.filter(
    (h) => h.condition.status === 'congested' || h.condition.status === 'blocked',
  ).length

  const avgSpeed =
    highways.reduce((sum, h) => sum + h.condition.speed, 0) / highways.length

  const latestUpdate = highways.reduce((latest, h) => {
    return h.updatedAt > latest ? h.updatedAt : latest
  }, highways[0].updatedAt)

  return {
    totalHighways: highways.length,
    congestionPercent: Math.round((congestedCount / highways.length) * 100),
    averageSpeed: Math.round(avgSpeed),
    lastUpdate: latestUpdate,
  }
}

/**
 * Maps Gaode API status codes to internal TrafficStatus enum values.
 * Status codes: 1=smooth, 2=slow, 3=congested, 4=blocked.
 * Unknown codes default to 'smooth'.
 */
function parseTrafficStatus(statusCode: string | undefined): TrafficStatus {
  switch (statusCode) {
    case '1': return 'smooth'
    case '2': return 'slow'
    case '3': return 'congested'
    case '4': return 'blocked'
    default: return 'smooth'
  }
}

export { parseTrafficStatus }

const initialState = {
  highways: [],
  selectedHighwayIds: HIGHWAYS.map((h) => h.id),
  stats: {
    totalHighways: 0,
    congestionPercent: 0,
    averageSpeed: 0,
    lastUpdate: null,
  },
  isLoading: false,
  error: null,
} as const

export const useTrafficStore = create<TrafficStore>((set, get) => ({
  ...initialState,

  setHighways: (highways) => {
    set({ highways })
    get().updateStats()
  },

  toggleHighway: (id) => {
    const current = get().selectedHighwayIds
    const updated = current.includes(id)
      ? current.filter((hid) => hid !== id)
      : [...current, id]
    set({ selectedHighwayIds: updated })
  },

  selectAllHighways: () => {
    set({ selectedHighwayIds: HIGHWAYS.map((h) => h.id) })
  },

  deselectAllHighways: () => {
    set({ selectedHighwayIds: [] })
  },

  setLoading: (loading) => set({ isLoading: loading }),

  setError: (error) => set({ error }),

  updateStats: () => {
    const { highways } = get()
    set({ stats: computeStats(highways) })
  },
}))
