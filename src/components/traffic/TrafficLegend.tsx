import { memo } from 'react'
import { TRAFFIC_STATUS_COLORS, TRAFFIC_STATUS_LABELS } from '../../utils/constants.ts'
import type { TrafficStatus } from '../../types/traffic.types.ts'

const STATUS_ORDER: ReadonlyArray<TrafficStatus> = ['smooth', 'slow', 'congested', 'blocked']

function TrafficLegendInner() {
  return (
    <div className="traffic-legend-panel">
      <h3 className="legend-title">Traffic Legend</h3>
      <ul className="legend-list">
        {STATUS_ORDER.map((status) => (
          <li key={status} className="legend-item">
            <span
              className="legend-color"
              style={{ backgroundColor: TRAFFIC_STATUS_COLORS[status] }}
            />
            <span className="legend-label">{TRAFFIC_STATUS_LABELS[status]}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export const TrafficLegend = memo(TrafficLegendInner)
