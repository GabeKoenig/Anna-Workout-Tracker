import { useEffect, useState } from 'react'
import { getProgram } from '../data'
import { formatDuration, isoDate, parseISODate, programWeekNumber, WEEKDAYS_LONG, weekdayIndex } from '../lib/dates'
import { detectPrs, formatSet, lastSetsForExercise } from '../lib/progress'
import {
  emptySet,
  findWorkout,
  resolveVariant,
  toLoggedExercises,
  updateActiveExercise,
} from '../lib/workout'
import { useStore } from '../store'
import type { BlockKind, PersonalRecord, SetLog, WorkoutLog } from '../types'
import { HistorySheet } from './HistorySheet'
import { ModeToggle } from './ModeToggle'
import { SummaryScreen } from './SummaryScreen'

const BLOCKS: { id: BlockKind; label: string }[] = [
  { id: 'warmup', label: 'Warm-Up' },
  { id: 'main', label: 'Main Sets' },
  { id: 'finisher', label: 'Finisher / Cooldown' },
]

export function WorkoutScreen({ onClose }: { onClose: () => void }) {
  const { state, setMode, setActiveWorkout, completeWorkout } = useStore()
  const active = state.activeWorkout
  const [historyName, setHistoryName] = useState<string | null>(null)
  const [restLeft, setRestLeft] = useState<number | null>(null)
  const [elapsed, setElapsed] = useState(0)
  const [summary, setSummary] = useState<{ log: WorkoutLog; prs: PersonalRecord[] } | null>(null)

  const workout = active ? findWorkout(active.programId, active.workoutId) : undefined

  useEffect(() => {
    if (!active) return
    const tick = () => {
      setElapsed(Math.max(0, Math.round((Date.now() - new Date(active.startedAt).getTime()) / 1000)))
    }
    tick()
    const timer = window.setInterval(tick, 1000)
    return () => window.clearInterval(timer)
  }, [active])

  useEffect(() => {
    if (restLeft == null || restLeft <= 0) return
    const timer = window.setTimeout(() => {
      setRestLeft((value) => (value == null || value <= 1 ? null : value - 1))
    }, 1000)
    return () => window.clearTimeout(timer)
  }, [restLeft])

  if (summary) {
    return <SummaryScreen log={summary.log} prs={summary.prs} onDone={onClose} />
  }

  if (!active || !workout) {
    return (
      <section className="screen">
        <p>No active workout.</p>
        <button type="button" className="ghost-btn" onClick={onClose}>
          Back
        </button>
      </section>
    )
  }

  const program = getProgram(active.programId)

  function patchSet(exerciseIndex: number, setIndex: number, patch: Partial<SetLog>) {
    if (!active) return
    const current = active.exercises[exerciseIndex]
    const sets = current.sets.map((set, i) => (i === setIndex ? { ...set, ...patch } : set))
    setActiveWorkout(updateActiveExercise(active, exerciseIndex, { sets }))
  }

  function finish() {
    if (!active || !workout) return
    const completedAt = new Date()
    const scheduledDate = active.date
    const scheduled = parseISODate(scheduledDate)
    const week = programWeekNumber(
      state.programStarts[active.programId],
      scheduled,
      program.weeks.length,
    )
    const log: WorkoutLog = {
      id: crypto.randomUUID(),
      date: isoDate(completedAt),
      programId: active.programId,
      workoutId: active.workoutId,
      workoutName: workout.name,
      mode: active.mode,
      startedAt: active.startedAt,
      completedAt: completedAt.toISOString(),
      durationSec: Math.max(1, Math.round((completedAt.getTime() - new Date(active.startedAt).getTime()) / 1000)),
      exercises: toLoggedExercises(workout, active),
      scheduledDate,
      scheduledLabel: `Week ${week}, ${WEEKDAYS_LONG[weekdayIndex(scheduled)]}: ${workout.name}`,
    }
    const prs = detectPrs(state.logs, log)
    completeWorkout(log)
    setSummary({ log, prs })
  }

  return (
    <section className="workout-screen" data-testid="workout-screen">
      <header className="workout-top">
        <button type="button" className="icon-btn" data-testid="workout-back" onClick={onClose}>
          ‹
        </button>
        <div>
          <p className="eyebrow">{program.shortName}</p>
          <h1>{workout.name}</h1>
        </div>
        <ModeToggle mode={active.mode} onChange={setMode} />
      </header>

      {program.note ? <p className="note pad">{program.note}</p> : null}

      {BLOCKS.map((block) => {
        const items = workout.exercises
          .map((exercise, index) => ({ exercise, index }))
          .filter((item) => item.exercise.block === block.id)
        if (items.length === 0) return null
        return (
          <div key={block.id} className="block">
            <h2>{block.label}</h2>
            {items.map(({ exercise, index }) => {
              const logged = active.exercises[index]
              const variant = resolveVariant(exercise, active.mode, logged.slot)
              const lastSets = lastSetsForExercise(state.logs, variant.name)
              const hasAlt = Boolean(active.mode === 'home' ? exercise.altHome : exercise.altGym)
              return (
                <article key={exercise.id} className="exercise-card" data-testid={`exercise-${exercise.id}`}>
                  <div className="exercise-head">
                    <div>
                      <h3>{variant.name}</h3>
                      <p className="muted">
                        {variant.equipment} · {exercise.sets} × {exercise.target}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="text-btn"
                      data-testid={`history-${exercise.id}`}
                      onClick={() => setHistoryName(variant.name)}
                    >
                      History
                    </button>
                  </div>
                  <p className="cue">{variant.cue}</p>
                  <div className="swap-row">
                    <button
                      type="button"
                      className="chip"
                      data-testid={`swap-mode-${exercise.id}`}
                      onClick={() => setMode(active.mode === 'home' ? 'gym' : 'home')}
                    >
                      Swap to {active.mode === 'home' ? 'Gym' : 'Home'}
                    </button>
                    {hasAlt ? (
                      <button
                        type="button"
                        className="chip"
                        data-testid={`swap-alt-${exercise.id}`}
                        onClick={() =>
                          setActiveWorkout(
                            updateActiveExercise(active, index, {
                              slot: logged.slot === 'primary' ? 'alt' : 'primary',
                            }),
                          )
                        }
                      >
                        {logged.slot === 'primary' ? 'Alternate move' : 'Original move'}
                      </button>
                    ) : null}
                  </div>

                  <div className="set-head">
                    <span>Set</span>
                    <span>Last time</span>
                    <span>{exercise.logKind === 'run' ? 'Miles' : exercise.logKind === 'time' ? 'Sec' : 'Lb'}</span>
                    <span>{exercise.logKind === 'run' ? 'Min' : exercise.logKind === 'time' ? 'Done' : 'Reps'}</span>
                    <span />
                  </div>

                  {logged.sets.map((set, setIndex) => (
                    <div key={setIndex} className={`set-row${set.completed ? ' done' : ''}`}>
                      <strong>{setIndex + 1}</strong>
                      <span className="last-time">{formatSet(lastSets?.[setIndex], exercise.logKind)}</span>
                      {exercise.logKind === 'reps' ? (
                        <>
                          <input
                            inputMode="decimal"
                            data-testid={`weight-${exercise.id}-${setIndex}`}
                            value={set.weight ?? ''}
                            placeholder="—"
                            onChange={(event) =>
                              patchSet(index, setIndex, {
                                weight: event.target.value === '' ? null : Number(event.target.value),
                              })
                            }
                          />
                          <input
                            inputMode="numeric"
                            data-testid={`reps-${exercise.id}-${setIndex}`}
                            value={set.reps ?? ''}
                            placeholder="—"
                            onChange={(event) =>
                              patchSet(index, setIndex, {
                                reps: event.target.value === '' ? null : Number(event.target.value),
                              })
                            }
                          />
                        </>
                      ) : null}
                      {exercise.logKind === 'time' ? (
                        <>
                          <input
                            inputMode="numeric"
                            data-testid={`seconds-${exercise.id}-${setIndex}`}
                            value={set.seconds ?? ''}
                            placeholder="—"
                            onChange={(event) =>
                              patchSet(index, setIndex, {
                                seconds: event.target.value === '' ? null : Number(event.target.value),
                              })
                            }
                          />
                          <span />
                        </>
                      ) : null}
                      {exercise.logKind === 'run' ? (
                        <>
                          <input
                            inputMode="decimal"
                            data-testid={`distance-${exercise.id}-${setIndex}`}
                            value={set.distance ?? ''}
                            placeholder="—"
                            onChange={(event) =>
                              patchSet(index, setIndex, {
                                distance: event.target.value === '' ? null : Number(event.target.value),
                              })
                            }
                          />
                          <input
                            inputMode="numeric"
                            data-testid={`minutes-${exercise.id}-${setIndex}`}
                            value={set.seconds != null ? Math.round(set.seconds / 60) : ''}
                            placeholder="—"
                            onChange={(event) =>
                              patchSet(index, setIndex, {
                                seconds: event.target.value === '' ? null : Number(event.target.value) * 60,
                              })
                            }
                          />
                        </>
                      ) : null}
                      <button
                        type="button"
                        className={set.completed ? 'check on' : 'check'}
                        data-testid={`check-${exercise.id}-${setIndex}`}
                        onClick={() => {
                          patchSet(index, setIndex, { completed: !set.completed })
                          if (!set.completed && exercise.restSec > 0) setRestLeft(exercise.restSec)
                        }}
                      >
                        ✓
                      </button>
                    </div>
                  ))}

                  <div className="set-actions">
                    <button
                      type="button"
                      className="text-btn"
                      onClick={() =>
                        setActiveWorkout(
                          updateActiveExercise(active, index, {
                            sets: [...logged.sets, emptySet(exercise.logKind)],
                          }),
                        )
                      }
                    >
                      Add set
                    </button>
                    {logged.sets.length > 1 ? (
                      <button
                        type="button"
                        className="text-btn"
                        onClick={() =>
                          setActiveWorkout(
                            updateActiveExercise(active, index, {
                              sets: logged.sets.slice(0, -1),
                            }),
                          )
                        }
                      >
                        Remove set
                      </button>
                    ) : null}
                    {exercise.restSec > 0 ? (
                      <button
                        type="button"
                        className="text-btn"
                        data-testid={`rest-${exercise.id}`}
                        onClick={() => setRestLeft(exercise.restSec)}
                      >
                        Rest {exercise.restSec}s
                      </button>
                    ) : null}
                  </div>
                </article>
              )
            })}
          </div>
        )
      })}

      <div className="workout-footer">
        {restLeft != null ? (
          <button type="button" className="rest-pill" data-testid="rest-timer" onClick={() => setRestLeft(null)}>
            Rest {formatDuration(restLeft)}
          </button>
        ) : (
          <span className="elapsed">In session {formatDuration(elapsed)}</span>
        )}
        <button type="button" className="primary-btn" data-testid="complete-workout" onClick={finish}>
          Complete workout
        </button>
      </div>

      {historyName ? <HistorySheet exerciseName={historyName} onClose={() => setHistoryName(null)} /> : null}
    </section>
  )
}
