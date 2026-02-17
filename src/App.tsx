import './App.css'
import { ErrorBoundary } from './components/common/ErrorBoundary.tsx'
import { MapContainer } from './components/map/MapContainer.tsx'
import { TrafficStats } from './components/traffic/TrafficStats.tsx'
import { HighwayFilter } from './components/traffic/HighwayFilter.tsx'
import { TrafficLegend } from './components/traffic/TrafficLegend.tsx'
import { useTrafficData } from './hooks/useTrafficData.ts'
import { useAutoRefresh } from './hooks/useAutoRefresh.ts'
import { useTrafficStore } from './stores/trafficStore.ts'
import { REFRESH_INTERVALS } from './utils/constants.ts'

function AppContent() {
  const { refresh } = useTrafficData()
  const { isLoading, error } = useTrafficStore()

  const {
    relativeTime,
    isAutoRefreshOn,
    toggleAutoRefresh,
    triggerRefresh,
  } = useAutoRefresh(refresh, {
    interval: REFRESH_INTERVALS.traffic,
    enabled: true,
  })

  function handleRefresh() {
    triggerRefresh()
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>春节高速路况实时监控</h1>
        <div className="header-actions">
          {error && <span className="header-error">{error}</span>}
          <span className="last-updated">
            Last updated: {relativeTime}
          </span>
          <button
            className={`auto-refresh-toggle ${isAutoRefreshOn ? 'active' : ''}`}
            onClick={toggleAutoRefresh}
            title={isAutoRefreshOn ? 'Pause auto-refresh' : 'Resume auto-refresh'}
          >
            {isAutoRefreshOn ? 'Auto' : 'Paused'}
          </button>
          <button
            className={`refresh-button ${isLoading ? 'loading' : ''}`}
            onClick={handleRefresh}
            disabled={isLoading}
          >
            <span className="refresh-icon">{isLoading ? '' : ''}</span>
            {isLoading ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>
      </header>

      <main className="app-main">
        <div className="map-container">
          <MapContainer />
        </div>

        <aside className="sidebar">
          <section className="traffic-stats">
            <TrafficStats />
          </section>

          <section className="highway-filter">
            <HighwayFilter />
          </section>
        </aside>
      </main>

      <TrafficLegend />
    </div>
  )
}

function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  )
}

export default App
