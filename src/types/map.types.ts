export interface MapCenter {
  readonly lng: number
  readonly lat: number
}

export interface MapConfig {
  readonly center: MapCenter
  readonly zoom: number
  readonly viewMode: '2D' | '3D'
  readonly mapStyle: string
}

export interface TrafficLayerConfig {
  readonly autoRefresh: boolean
  readonly interval: number
}

export interface MapState {
  readonly map: AMap.Map | null
  readonly trafficLayer: AMap.TileLayer.Traffic | null
  readonly isLoaded: boolean
  readonly isTrafficVisible: boolean
  readonly error: string | null
}

export interface MapActions {
  readonly setMap: (map: AMap.Map) => void
  readonly setTrafficLayer: (layer: AMap.TileLayer.Traffic) => void
  readonly setLoaded: (loaded: boolean) => void
  readonly setTrafficVisible: (visible: boolean) => void
  readonly setError: (error: string | null) => void
  readonly reset: () => void
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace AMap {
    interface MapOptions {
      center?: [number, number]
      zoom?: number
      viewMode?: '2D' | '3D'
      mapStyle?: string
    }

    class Map {
      constructor(container: string | HTMLElement, options?: MapOptions)
      add(layer: TileLayer.Traffic): void
      remove(layer: TileLayer.Traffic): void
      destroy(): void
      setCenter(center: [number, number]): void
      setZoom(zoom: number): void
      getCenter(): { lng: number; lat: number }
      getZoom(): number
    }

    // eslint-disable-next-line @typescript-eslint/no-namespace
    namespace TileLayer {
      interface TrafficOptions {
        autoRefresh?: boolean
        interval?: number
      }

      class Traffic {
        constructor(options?: TrafficOptions)
        show(): void
        hide(): void
        setMap(map: Map | null): void
      }
    }
  }
}

export type MapStore = MapState & MapActions
