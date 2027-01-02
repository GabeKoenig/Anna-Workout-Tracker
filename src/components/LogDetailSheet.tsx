import { getProgram } from '../data'
import { formatDuration } from '../lib/dates'
import { formatSet, logCalendarDate, scheduledWorkoutLabel } from '../lib/progress'
import { useStore } from '../store'
import type { WorkoutLog } from '../types'

export function LogDetailSheet({ log, onClose }: { log: WorkoutLog; onClose: () => void }) {
  const { state } = useStore()
  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" onClick={(event) => event.stopPropagation()} data-testid="log-detail">
        <div className="sheet-head">
          <div>
            <p className="eyebrow">
              {getProgram(log.programId).shortName} · {log.mode === 'home' ? 'Home' : 'Gym'}
            </p>
            <h2>{log.workoutName}</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose}>
            ✕
          </button>
        </div>
        <p className="muted">
          {logCalendarDate(log)} · {formatDuration(log.durationSec)}
        </p>
        <p className="muted">{scheduledWorkoutLabel(log, state.programStarts)}</p>
        <div className="stack tight">
          {log.exercises.map((exercise) => (
            <article key={exercise.exerciseId} className="list-card static">
              <strong>{exercise.name}</strong>
              <span>
                {exercise.sets
                  .map((set, index) => `S${index + 1} ${formatSet(set, exercise.logKind)}`)
                  .join('  ·  ')}
              </span>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
