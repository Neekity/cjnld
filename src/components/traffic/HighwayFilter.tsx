import { memo } from 'react'
import { useTrafficStore } from '../../stores/trafficStore.ts'
import { HIGHWAYS } from '../../utils/constants.ts'

function HighwayFilterInner() {
  const { selectedHighwayIds, toggleHighway, selectAllHighways, deselectAllHighways } =
    useTrafficStore()

  const allSelected = selectedHighwayIds.length === HIGHWAYS.length
  const noneSelected = selectedHighwayIds.length === 0

  return (
    <div className="highway-filter-panel">
      <h3 className="filter-title">Highway Filter</h3>
      <div className="filter-actions">
        <button
          className="filter-btn"
          onClick={selectAllHighways}
          disabled={allSelected}
        >
          Select All
        </button>
        <button
          className="filter-btn"
          onClick={deselectAllHighways}
          disabled={noneSelected}
        >
          Deselect All
        </button>
      </div>
      <ul className="filter-list">
        {HIGHWAYS.map((highway) => (
          <li key={highway.id} className="filter-item">
            <label className="filter-label">
              <input
                type="checkbox"
                checked={selectedHighwayIds.includes(highway.id)}
                onChange={() => toggleHighway(highway.id)}
              />
              <span className="filter-highway-name">{highway.fullName}</span>
              <span className="filter-highway-route">
                {highway.startCity} - {highway.endCity}
              </span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}

export const HighwayFilter = memo(HighwayFilterInner)
