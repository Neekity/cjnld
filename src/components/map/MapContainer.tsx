import { useMapInit } from '../../hooks/useMapInit.ts'
import { useMapStore } from '../../stores/mapStore.ts'

const MAP_CONTAINER_ID = 'amap-container'

export function MapContainer() {
  const { isLoaded, error, isTrafficVisible, trafficLayer } = useMapStore()

  useMapInit(MAP_CONTAINER_ID)

  function handleToggleTraffic() {
    if (!trafficLayer) return
    if (isTrafficVisible) {
      trafficLayer.hide()
    } else {
      trafficLayer.show()
    }
    useMapStore.getState().setTrafficVisible(!isTrafficVisible)
  }

  return (
    <div className="map-wrapper">
      <div id={MAP_CONTAINER_ID} className="map-view" />

      {!isLoaded && !error && (
        <div className="map-loading-overlay">
          <div className="map-loading-spinner" />
          <p>Loading map...</p>
        </div>
      )}

      {error && (
        <div className="map-error-overlay">
          <p className="map-error-icon">!</p>
          <p className="map-error-text">{error}</p>
          <button
            className="map-error-retry"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      )}

      {isLoaded && (
        <button
          className="traffic-toggle-btn"
          onClick={handleToggleTraffic}
          title={isTrafficVisible ? 'Hide traffic' : 'Show traffic'}
        >
          {isTrafficVisible ? 'Hide Traffic' : 'Show Traffic'}
        </button>
      )}
    </div>
  )
}
