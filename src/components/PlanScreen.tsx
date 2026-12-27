import { getProgram } from '../data'
import { formatLongDate, isoDate, programWeekNumber, WEEKDAYS, weekDates } from '../lib/dates'
import { logsOnDate } from '../lib/progress'
import { useStore } from '../store'
import { ModeToggle } from './ModeToggle'

export function PlanScreen({
  selectedDate,
  onSelectDate,
  onStart,
  onOpenLog,
}: {
  selectedDate: Date
  onSelectDate: (date: Date) => void
  onStart: () => void
  onOpenLog: (logId: string) => void
}) {
  const { state, setMode } = useStore()
  const program = getProgram(state.activeProgramId)
  const week = programWeekNumber(
    state.programStarts[program.id],
    selectedDate,
    program.weeks.length,
  )
  const weekPlan = program.weeks[week - 1]
  const days = weekDates(selectedDate)
  const selectedIso = isoDate(selectedDate)
  const weekday = (selectedDate.getDay() + 6) % 7
  const dayPlan = weekPlan.days[weekday]
  const workout = dayPlan.workoutId ? program.workouts[dayPlan.workoutId] : null
  const dayLogs = logsOnDate(state.logs, selectedIso)
  const todayIso = isoDate()

  return (
    <section className="screen">
      <header className="topbar">
        <div>
          <p className="eyebrow">Week {week} · {weekPlan.theme}</p>
          <h1>{program.shortName}</h1>
        </div>
        <ModeToggle mode={state.mode} onChange={setMode} />
      </header>

      <div className="week-strip" data-testid="week-strip">
        {days.map((date, index) => {
          const iso = isoDate(date)
          const plan = weekPlan.days[index]
          const done = logsOnDate(state.logs, iso).length > 0
          const selected = iso === selectedIso
          return (
            <button
              key={iso}
              type="button"
              className={`week-day${selected ? ' selected' : ''}${iso === todayIso ? ' today' : ''}${done ? ' done' : ''}`}
              data-testid={`week-day-${index}`}
              onClick={() => onSelectDate(date)}
            >
              <span>{WEEKDAYS[index]}</span>
              <strong>{date.getDate()}</strong>
              <em>{done ? 'Done' : plan.workoutId ? 'Train' : 'Rest'}</em>
            </button>
          )
        })}
      </div>

      <p className="date-line">{formatLongDate(selectedDate)}</p>

      {workout ? (
        <article className="hero-card">
          <p className="eyebrow">
            {selectedIso === todayIso
              ? workout.kind === 'run'
                ? 'Today’s run'
                : 'Today’s set'
              : workout.kind === 'run'
                ? 'Run day'
                : 'This day’s set'}
          </p>
          <h2>{workout.name}</h2>
          <p className="muted">{workout.focus}</p>
          <div className="meta-row">
            <span>{workout.minutes} min</span>
            <span>{workout.exercises.length} moves</span>
            <span>{state.mode === 'home' ? 'Home kit' : 'Orem Rec Center'}</span>
          </div>
          {workout.note ? <p className="note">{workout.note}</p> : null}
          {program.note ? <p className="note">{program.note}</p> : null}
          <button type="button" className="primary-btn" data-testid="start-workout" onClick={onStart}>
            {state.activeWorkout?.workoutId === workout.id && state.activeWorkout.date === selectedIso
              ? 'Resume workout'
              : 'Start workout'}
          </button>
        </article>
      ) : (
        <article className="hero-card rest">
          <p className="eyebrow">Recovery</p>
          <h2>Rest day</h2>
          <p className="muted">Walk, stretch, or simply recover. The next session is already on the plan.</p>
        </article>
      )}

      {dayLogs.length > 0 ? (
        <div className="stack">
          <h3>Logged this day</h3>
          {dayLogs.map((log) => (
            <button
              key={log.id}
              type="button"
              className="list-card"
              onClick={() => onOpenLog(log.id)}
            >
              <strong>{log.workoutName}</strong>
              <span>
                {log.mode === 'home' ? 'Home' : 'Gym'} · {log.exercises.length} exercises
              </span>
            </button>
          ))}
        </div>
      ) : null}

      <div className="stack">
        <h3>This week</h3>
        {weekPlan.days.map((item, index) => (
          <button
            key={item.label + index}
            type="button"
            className="list-card"
            onClick={() => onSelectDate(days[index])}
          >
            <strong>
              {WEEKDAYS[index]} · {item.label}
            </strong>
            <span>{item.workoutId ? program.workouts[item.workoutId]?.focus : 'Rest and restore'}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
