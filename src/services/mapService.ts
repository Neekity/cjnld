/**
 * Map service module for Gaode (AMap) SDK integration.
 *
 * Handles SDK loading, map instance creation, and traffic layer configuration.
 * The SDK is loaded dynamically via @amap/amap-jsapi-loader to avoid
 * bundling the entire AMap library.
 */
import AMapLoader from '@amap/amap-jsapi-loader'
import { env } from '../config/env.ts'
import type { MapConfig, TrafficLayerConfig } from '../types/map.types.ts'

/** Default map configuration centered on Beijing with national-level zoom */
export const DEFAULT_MAP_CONFIG: MapConfig = {
  center: { lng: 116.397428, lat: 39.90923 },
  zoom: 6,
  viewMode: '2D',
  mapStyle: 'amap://styles/dark',
}

/** Default traffic layer config with auto-refresh derived from env settings */
export const DEFAULT_TRAFFIC_CONFIG: TrafficLayerConfig = {
  autoRefresh: true,
  interval: env.mapRefreshInterval / 1000,
}

/**
 * Loads the AMap SDK asynchronously with security credentials.
 * Sets the global security config before loading to satisfy Gaode's
 * JSAPI security requirements (required since 2021-12-02).
 *
 * @returns The AMap global namespace with all requested plugins
 * @throws Error if SDK loading fails (network, invalid key, etc.)
 */
export async function loadAMapSDK(): Promise<typeof AMap> {
  try {
    window._AMapSecurityConfig = {
      securityJsCode: env.amapSecurityCode,
    }

    const amap = await AMapLoader.load({
      key: env.amapKey,
      version: '2.0',
      plugins: ['AMap.TileLayer.Traffic', 'AMap.Scale', 'AMap.ToolBar'],
    }) as typeof AMap

    return amap
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load AMap SDK'
    throw new Error(`AMap SDK load error: ${message}`)
  }
}

/**
 * Creates a new AMap.Map instance attached to the given container.
 *
 * @param container - DOM element ID or HTMLElement to render the map into
 * @param config - Map configuration (center, zoom, style). Defaults to DEFAULT_MAP_CONFIG
 * @returns The created AMap.Map instance
 */
export function createMap(
  container: string | HTMLElement,
  config: MapConfig = DEFAULT_MAP_CONFIG,
): AMap.Map {
  const map = new AMap.Map(container, {
    center: [config.center.lng, config.center.lat],
    zoom: config.zoom,
    viewMode: config.viewMode,
    mapStyle: config.mapStyle,
  })
  return map
}
