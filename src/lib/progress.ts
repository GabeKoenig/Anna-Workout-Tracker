import { isoWeekKey, parseISODate } from './dates'
import type { LoggedExercise, PersonalRecord, SetLog, WorkoutLog } from '../types'

export function lastSessionForExercise(
  logs: WorkoutLog[],
  exerciseName: string,
): WorkoutLog | undefined {
  return [...logs]
    .reverse()
    .find((log) => log.exercises.some((exercise) => exercise.name === exerciseName))
}

export function lastSetsForExercise(logs: WorkoutLog[], exerciseName: string): SetLog[] | undefined {
  const session = lastSessionForExercise(logs, exerciseName)
  return session?.exercises.find((exercise) => exercise.name === exerciseName)?.sets
}

export function formatSet(set: SetLog | undefined, kind: LoggedExercise['logKind']): string {
  if (!set) return '—'
  if (kind === 'run') {
    const miles = set.distance != null ? `${set.distance} mi` : '—'
    const mins = set.seconds != null ? `${Math.round(set.seconds / 60)} min` : ''
    return mins ? `${miles} · ${mins}` : miles
  }
  if (kind === 'time') {
    return set.seconds != null ? `${set.seconds}s` : '—'
  }
  if (set.weight == null && set.reps == null) return '—'
  if (set.weight == null) return `${set.reps ?? '—'} reps`
  return `${set.weight} lb × ${set.reps ?? '—'}`
}

export function bestSet(sets: SetLog[]): SetLog | null {
  const completed = sets.filter((set) => set.completed && (set.weight != null || set.reps != null))
  if (completed.length === 0) return null
  return completed.reduce((best, set) => {
    const bestWeight = best.weight ?? 0
    const setWeight = set.weight ?? 0
    if (setWeight > bestWeight) return set
    if (setWeight === bestWeight && (set.reps ?? 0) > (best.reps ?? 0)) return set
    return best
  })
}

export function detectPrs(previousLogs: WorkoutLog[], nextLog: WorkoutLog): PersonalRecord[] {
  const prs: PersonalRecord[] = []
  for (const exercise of nextLog.exercises) {
    if (exercise.logKind !== 'reps') continue
    const current = bestSet(exercise.sets)
    if (!current || current.weight == null) continue

    let priorWeight = 0
    let priorReps = 0
    for (const log of previousLogs) {
      const match = log.exercises.find((item) => item.name === exercise.name)
      if (!match) continue
      const best = bestSet(match.sets)
      if (!best || best.weight == null) continue
      if (best.weight > priorWeight || (best.weight === priorWeight && (best.reps ?? 0) > priorReps)) {
        priorWeight = best.weight
        priorReps = best.reps ?? 0
      }
    }

    const reps = current.reps ?? 0
    if (current.weight > priorWeight || (current.weight === priorWeight && reps > priorReps && priorWeight > 0)) {
      prs.push({
        exerciseName: exercise.name,
        weight: current.weight,
        reps,
        date: nextLog.date,
        logId: nextLog.id,
      })
    }
  }
  return prs
}

export function allPrs(logs: WorkoutLog[]): PersonalRecord[] {
  const records: PersonalRecord[] = []
  const seen: WorkoutLog[] = []
  for (const log of logs) {
    records.push(...detectPrs(seen, log))
    seen.push(log)
  }
  return records.reverse()
}

export function workoutsThisWeek(logs: WorkoutLog[], now = new Date()): number {
  const key = isoWeekKey(now)
  return logs.filter((log) => isoWeekKey(parseISODate(log.date)) === key).length
}

export function weeklyStreak(logs: WorkoutLog[], goal: number, now = new Date()): number {
  if (logs.length === 0) return 0
  const counts = new Map<string, number>()
  for (const log of logs) {
    const key = isoWeekKey(parseISODate(log.date))
    counts.set(key, (counts.get(key) ?? 0) + 1)
  }

  let streak = 0
  const cursor = parseISODate(isoWeekKey(now))
  const thisWeek = counts.get(isoWeekKey(cursor)) ?? 0
  if (thisWeek >= goal) streak += 1

  cursor.setDate(cursor.getDate() - 7)
  while ((counts.get(isoWeekKey(cursor)) ?? 0) >= goal) {
    streak += 1
    cursor.setDate(cursor.getDate() - 7)
  }
  return streak
}

export function logsOnDate(logs: WorkoutLog[], date: string): WorkoutLog[] {
  return logs.filter((log) => log.date === date)
}

export function historyForExercise(logs: WorkoutLog[], exerciseName: string): WorkoutLog[] {
  return logs.filter((log) => log.exercises.some((exercise) => exercise.name === exerciseName)).reverse()
}
