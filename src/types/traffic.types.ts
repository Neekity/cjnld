export interface HighwayInfo {
  readonly id: string
  readonly name: string
  readonly fullName: string
  readonly startCity: string
  readonly endCity: string
}

export type TrafficStatus = 'smooth' | 'slow' | 'congested' | 'blocked'

export interface TrafficCondition {
  readonly status: TrafficStatus
  readonly speed: number
  readonly congestionIndex: number
}

export interface HighwayTraffic {
  readonly highway: HighwayInfo
  readonly condition: TrafficCondition
  readonly updatedAt: string
}

export interface TrafficStats {
  readonly totalHighways: number
  readonly congestionPercent: number
  readonly averageSpeed: number
  readonly lastUpdate: string | null
}

export interface TrafficState {
  readonly highways: ReadonlyArray<HighwayTraffic>
  readonly selectedHighwayIds: ReadonlyArray<string>
  readonly stats: TrafficStats
  readonly isLoading: boolean
  readonly error: string | null
}

export interface TrafficActions {
  readonly setHighways: (highways: ReadonlyArray<HighwayTraffic>) => void
  readonly toggleHighway: (id: string) => void
  readonly selectAllHighways: () => void
  readonly deselectAllHighways: () => void
  readonly setLoading: (loading: boolean) => void
  readonly setError: (error: string | null) => void
  readonly updateStats: () => void
}

export type TrafficStore = TrafficState & TrafficActions

export interface GaodeTrafficResponse {
  readonly status: string
  readonly info: string
  readonly trafficinfo?: {
    readonly description?: string
    readonly evaluation?: {
      readonly expedite?: string
      readonly congested?: string
      readonly blocked?: string
      readonly unknown?: string
      readonly status?: string
    }
  }
}
