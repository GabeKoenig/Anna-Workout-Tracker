import { formatShortDate } from '../lib/dates'
import { formatSet, historyForExercise, logCalendarDate } from '../lib/progress'
import { useStore } from '../store'

export function HistorySheet({
  exerciseName,
  onClose,
}: {
  exerciseName: string
  onClose: () => void
}) {
  const { state } = useStore()
  const history = historyForExercise(state.logs, exerciseName)

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" onClick={(event) => event.stopPropagation()} data-testid="history-sheet">
        <div className="sheet-head">
          <div>
            <p className="eyebrow">Exercise history</p>
            <h2>{exerciseName}</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose}>
            ✕
          </button>
        </div>
        {history.length === 0 ? (
          <p className="muted">No logged sessions yet. Finish a workout to start the history.</p>
        ) : (
          <div className="stack tight">
            {history.map((log) => {
              const exercise = log.exercises.find((item) => item.name === exerciseName)
              if (!exercise) return null
              return (
                <article key={log.id} className="list-card static">
                  <strong>
                    {formatShortDate(logCalendarDate(log))} · {log.workoutName}
                  </strong>
                  <span>
                    {exercise.sets
                      .map((set, index) => `S${index + 1} ${formatSet(set, exercise.logKind)}`)
                      .join('  ·  ')}
                  </span>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
