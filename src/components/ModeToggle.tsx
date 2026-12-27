import type { Mode } from '../types'

export function ModeToggle({ mode, onChange }: { mode: Mode; onChange: (mode: Mode) => void }) {
  return (
    <div className="mode-toggle" data-testid="mode-toggle" role="group" aria-label="Training mode">
      <button
        type="button"
        className={mode === 'home' ? 'active' : ''}
        data-testid="mode-home"
        onClick={() => onChange('home')}
      >
        Home
      </button>
      <button
        type="button"
        className={mode === 'gym' ? 'active' : ''}
        data-testid="mode-gym"
        onClick={() => onChange('gym')}
      >
        Gym
      </button>
    </div>
  )
}
