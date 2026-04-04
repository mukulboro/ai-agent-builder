

import './MobileDock.css'

interface MobileDockProps {
  hasProfile: boolean
  skillsCount: number
  layersCount: number
  hasProvider: boolean
  onDockClick: () => void
}

/**
 * MobileDock Component
 * 
 * A floating bottom bar that appears specifically on small screens (e.g. mobile devices). 
 * It allows the user to persistently keep track of their canvas selections while 
 * scrolling through the vertically-stacked library. Tapping it smoothly scrolls 
 * the window to the actual Canvas.
 *
 * @param {MobileDockProps} props - Current agent selections
 * @returns {JSX.Element | null} React Component
 */
export default function MobileDock({
  hasProfile,
  skillsCount,
  layersCount,
  hasProvider,
  onDockClick,
}: MobileDockProps) {
  const totalItems = (hasProfile ? 1 : 0) + skillsCount + layersCount + (hasProvider ? 1 : 0)

  if (totalItems === 0) return null

  return (
    <div className="mobile-dock" onClick={onDockClick} role="button" tabIndex={0}>
      <div className="mobile-dock-content">
        <div className="dock-title">
          View Canvas <span className="dock-badge">{totalItems}</span>
        </div>
        <div className="dock-icons">
          {hasProfile && <span className="dock-icon" title="Profile Selected">🤖</span>}
          {skillsCount > 0 && (
            <span className="dock-icon dock-count" title={`${skillsCount} Skills`}>
              ⚡ {skillsCount}
            </span>
          )}
          {layersCount > 0 && (
            <span className="dock-icon dock-count" title={`${layersCount} Layers`}>
              🧩 {layersCount}
            </span>
          )}
          {hasProvider && <span className="dock-icon" title="Provider Selected">☁️</span>}
        </div>
      </div>
      <div className="dock-arrow">↑</div>
    </div>
  )
}
