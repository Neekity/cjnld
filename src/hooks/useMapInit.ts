import { useEffect, useRef } from 'react'
import { useMapStore } from '../stores/mapStore.ts'
import { loadAMapSDK, createMap, DEFAULT_MAP_CONFIG, DEFAULT_TRAFFIC_CONFIG } from '../services/mapService.ts'

export function useMapInit(containerId: string) {
  const { setMap, setTrafficLayer, setLoaded, setError, reset } = useMapStore()
  const initRef = useRef(false)

  useEffect(() => {
    if (initRef.current) return
    initRef.current = true

    let mapInstance: AMap.Map | null = null
    let trafficInstance: AMap.TileLayer.Traffic | null = null

    async function init() {
      try {
        setError(null)
        await loadAMapSDK()

        mapInstance = createMap(containerId, DEFAULT_MAP_CONFIG)
        setMap(mapInstance)

        trafficInstance = new AMap.TileLayer.Traffic({
          autoRefresh: DEFAULT_TRAFFIC_CONFIG.autoRefresh,
          interval: DEFAULT_TRAFFIC_CONFIG.interval,
        })
        mapInstance.add(trafficInstance)
        setTrafficLayer(trafficInstance)

        setLoaded(true)
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Map initialization failed'
        setError(message)
        setLoaded(false)
      }
    }

    init()

    return () => {
      if (trafficInstance) {
        trafficInstance.setMap(null)
      }
      if (mapInstance) {
        mapInstance.destroy()
      }
      reset()
      initRef.current = false
    }
  }, [containerId, setMap, setTrafficLayer, setLoaded, setError, reset])
}
