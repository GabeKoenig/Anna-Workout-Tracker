import { formatDuration } from '../lib/dates'
import type { PersonalRecord, WorkoutLog } from '../types'

export function SummaryScreen({
  log,
  prs,
  onDone,
}: {
  log: WorkoutLog
  prs: PersonalRecord[]
  onDone: () => void
}) {
  const completedSets = log.exercises.reduce(
    (sum, exercise) => sum + exercise.sets.filter((set) => set.completed).length,
    0,
  )

  return (
    <section className="screen summary" data-testid="summary-screen">
      <p className="eyebrow">Session complete</p>
      <h1>{log.workoutName}</h1>
      <p className="muted">
        {log.mode === 'home' ? 'Home' : 'Gym'} · {formatDuration(log.durationSec)} · {completedSets} sets checked
      </p>
      {prs.length > 0 ? (
        <article className="panel">
          <h2>New personal records</h2>
          {prs.map((pr) => (
            <p key={pr.exerciseName}>
              {pr.exerciseName}: {pr.weight} lb × {pr.reps}
            </p>
          ))}
        </article>
      ) : (
        <article className="panel">
          <h2>Logged and saved</h2>
          <p className="muted">This session is on your calendar and ready for next time’s comparison.</p>
        </article>
      )}
      <button type="button" className="primary-btn" data-testid="summary-done" onClick={onDone}>
        Back to plan
      </button>
    </section>
  )
}
