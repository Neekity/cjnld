import { create } from 'zustand'
import type { MapStore } from '../types/map.types.ts'

const initialState = {
  map: null,
  trafficLayer: null,
  isLoaded: false,
  isTrafficVisible: true,
  error: null,
} as const

export const useMapStore = create<MapStore>((set) => ({
  ...initialState,

  setMap: (map) => set({ map }),

  setTrafficLayer: (layer) => set({ trafficLayer: layer }),

  setLoaded: (loaded) => set({ isLoaded: loaded }),

  setTrafficVisible: (visible) => set({ isTrafficVisible: visible }),

  setError: (error) => set({ error }),

  reset: () => set({ ...initialState }),
}))
