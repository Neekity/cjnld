import { memo } from 'react'
import { useTrafficStore } from '../../stores/trafficStore.ts'

function formatTime(isoString: string | null): string {
  if (!isoString) return '--'
  try {
    const date = new Date(isoString)
    return date.toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
  } catch {
    return '--'
  }
}

function TrafficStatsInner() {
  const { stats, isLoading } = useTrafficStore()

  return (
    <div className="traffic-stats-panel">
      <h3 className="stats-title">Traffic Overview</h3>
      {isLoading && <p className="stats-loading">Updating...</p>}
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-value">{stats.totalHighways}</span>
          <span className="stat-label">Monitored</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{stats.congestionPercent}%</span>
          <span className="stat-label">Congestion</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{stats.averageSpeed}</span>
          <span className="stat-label">Avg km/h</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{formatTime(stats.lastUpdate)}</span>
          <span className="stat-label">Last Update</span>
        </div>
      </div>
    </div>
  )
}

export const TrafficStats = memo(TrafficStatsInner)
