import { useMemo, useState } from 'react'
import { getProgram } from '../data'
import { isoDate, monthLabel, startOfMonthGrid, WEEKDAYS } from '../lib/dates'
import { allPrs, logsOnDate, weeklyStreak, workoutsThisWeek } from '../lib/progress'
import { useStore } from '../store'
import type { WorkoutLog } from '../types'

export function ProgressScreen({ onOpenLog }: { onOpenLog: (log: WorkoutLog) => void }) {
  const { state } = useStore()
  const [now] = useState(() => new Date())
  const [cursor, setCursor] = useState({ year: now.getFullYear(), month: now.getMonth() })
  const [selected, setSelected] = useState<string | null>(null)

  const streak = weeklyStreak(state.logs, state.weeklyGoal)
  const weekCount = workoutsThisWeek(state.logs)
  const prs = allPrs(state.logs).slice(0, 6)
  const grid = startOfMonthGrid(cursor.year, cursor.month)
  const selectedLogs = selected ? logsOnDate(state.logs, selected) : []

  const weekDays = useMemo(() => {
    const monday = new Date(now)
    const day = monday.getDay()
    monday.setDate(monday.getDate() + (day === 0 ? -6 : 1 - day))
    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date(monday)
      date.setDate(monday.getDate() + i)
      return date
    })
  }, [now])

  return (
    <section className="screen">
      <header className="topbar">
        <div>
          <p className="eyebrow">Keep the chain</p>
          <h1>Progress</h1>
        </div>
      </header>

      <div className="stat-grid">
        <article className="stat-card">
          <p className="eyebrow">Weekly streak</p>
          <strong data-testid="streak-value">{streak}</strong>
          <span>weeks at {state.weeklyGoal}+ sessions</span>
        </article>
        <article className="stat-card">
          <p className="eyebrow">Completed</p>
          <strong data-testid="total-workouts">{state.logs.length}</strong>
          <span>workouts logged</span>
        </article>
      </div>

      <article className="panel">
        <h2>This week</h2>
        <p className="muted">
          {weekCount} of {state.weeklyGoal} toward the weekly goal
        </p>
        <div className="mini-week">
          {weekDays.map((date) => {
            const iso = isoDate(date)
            const done = logsOnDate(state.logs, iso).length > 0
            return (
              <div key={iso} className={done ? 'mini-day done' : 'mini-day'}>
                <span>{WEEKDAYS[(date.getDay() + 6) % 7]}</span>
                <strong>{date.getDate()}</strong>
              </div>
            )
          })}
        </div>
      </article>

      <article className="panel">
        <div className="calendar-head">
          <button
            type="button"
            className="icon-btn"
            onClick={() =>
              setCursor((prev) =>
                prev.month === 0 ? { year: prev.year - 1, month: 11 } : { year: prev.year, month: prev.month - 1 },
              )
            }
          >
            ‹
          </button>
          <h2>{monthLabel(cursor.year, cursor.month)}</h2>
          <button
            type="button"
            className="icon-btn"
            onClick={() =>
              setCursor((prev) =>
                prev.month === 11 ? { year: prev.year + 1, month: 0 } : { year: prev.year, month: prev.month + 1 },
              )
            }
          >
            ›
          </button>
        </div>
        <div className="calendar-weekdays">
          {WEEKDAYS.map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
        <div className="calendar-grid" data-testid="calendar-grid">
          {grid.map((date) => {
            const iso = isoDate(date)
            const inMonth = date.getMonth() === cursor.month
            const done = logsOnDate(state.logs, iso).length > 0
            return (
              <button
                key={iso}
                type="button"
                className={`cal-day${inMonth ? '' : ' faded'}${done ? ' done' : ''}${iso === isoDate() ? ' today' : ''}`}
                data-testid={done ? `cal-done-${iso}` : undefined}
                onClick={() => setSelected(iso)}
              >
                {date.getDate()}
              </button>
            )
          })}
        </div>
        {selected ? (
          <div className="stack tight">
            <h3>{selected}</h3>
            {selectedLogs.length === 0 ? (
              <p className="muted">No workout logged this day.</p>
            ) : (
              selectedLogs.map((log) => (
                <button key={log.id} type="button" className="list-card" onClick={() => onOpenLog(log)}>
                  <strong>{log.workoutName}</strong>
                  <span>
                    {getProgram(log.programId).shortName} · {log.mode === 'home' ? 'Home' : 'Gym'}
                  </span>
                </button>
              ))
            )}
          </div>
        ) : null}
      </article>

      <article className="panel">
        <h2>Recent personal records</h2>
        {prs.length === 0 ? (
          <p className="muted">PRs appear here after you log heavier or higher-rep sets.</p>
        ) : (
          <div className="stack tight">
            {prs.map((pr) => (
              <div key={`${pr.logId}-${pr.exerciseName}`} className="list-card static">
                <strong>{pr.exerciseName}</strong>
                <span>
                  {pr.weight} lb × {pr.reps} · {pr.date}
                </span>
              </div>
            ))}
          </div>
        )}
      </article>
    </section>
  )
}
