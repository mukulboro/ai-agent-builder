import { useMemo } from 'react'
import './CompletenessBar.css'

interface CompletenessBarProps {
  hasProfile: boolean
  skillCount: number
  layerCount: number
  hasProvider: boolean
}

/**
 * CompletenessBar Component
 * 
 * Displays a visual progress bar indicating how close the user is to configuring 
 * a complete AI agent. Renders steps and a glowing gradient fill track.
 *
 * @param {CompletenessBarProps} props - Evaluated criteria to calculate percentage
 * @returns {JSX.Element} React Component
 */
export default function CompletenessBar({
  hasProfile,
  skillCount,
  layerCount,
  hasProvider,
}: CompletenessBarProps) {
  const { percentage, label, steps } = useMemo(() => {
    const checks = [
      { name: 'Profile', done: hasProfile },
      { name: 'Skills', done: skillCount > 0 },
      { name: 'Layers', done: layerCount > 0 },
      { name: 'Provider', done: hasProvider },
    ]
    const done = checks.filter(c => c.done).length
    const pct = Math.round((done / checks.length) * 100)

    let lbl = 'Getting started...'
    if (pct === 25) lbl = 'Good start!'
    else if (pct === 50) lbl = 'Halfway there!'
    else if (pct === 75) lbl = 'Almost ready!'
    else if (pct === 100) lbl = 'Agent complete! ✨'

    return { percentage: pct, label: lbl, steps: checks }
  }, [hasProfile, skillCount, layerCount, hasProvider])

  return (
    <div className="completeness-bar">
      <div className="completeness-header">
        <span className="completeness-label">{label}</span>
        <span className="completeness-pct">{percentage}%</span>
      </div>
      <div className="completeness-track">
        <div
          className="completeness-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="completeness-steps">
        {steps.map(step => (
          <span
            key={step.name}
            className={`completeness-step ${step.done ? 'is-done' : ''}`}
          >
            {step.done ? '✓' : '○'} {step.name}
          </span>
        ))}
      </div>
    </div>
  )
}
