import { getProgram } from '../data'
import type {
  ActiveExercise,
  ActiveWorkout,
  ExerciseDef,
  LoggedExercise,
  Mode,
  ProgramId,
  SetLog,
  Variant,
  VariantSlot,
  WorkoutDef,
} from '../types'

export function emptySet(kind: ExerciseDef['logKind']): SetLog {
  return {
    weight: kind === 'reps' ? null : null,
    reps: null,
    seconds: null,
    distance: null,
    completed: false,
  }
}

export function resolveVariant(
  exercise: ExerciseDef,
  mode: Mode,
  slot: VariantSlot,
): Variant {
  if (slot === 'alt') {
    const alt = mode === 'home' ? exercise.altHome : exercise.altGym
    if (alt) return alt
  }
  return mode === 'home' ? exercise.home : exercise.gym
}

export function startActiveWorkout(
  programId: ProgramId,
  workout: WorkoutDef,
  date: string,
  mode: Mode,
): ActiveWorkout {
  return {
    programId,
    workoutId: workout.id,
    date,
    mode,
    startedAt: new Date().toISOString(),
    exercises: workout.exercises.map((exercise) => ({
      exerciseId: exercise.id,
      slot: 'primary',
      sets: Array.from({ length: exercise.sets }, () => emptySet(exercise.logKind)),
    })),
  }
}

export function findWorkout(programId: ProgramId, workoutId: string): WorkoutDef | undefined {
  return getProgram(programId).workouts[workoutId]
}

export function toLoggedExercises(
  workout: WorkoutDef,
  active: ActiveWorkout,
): LoggedExercise[] {
  return workout.exercises.map((exercise, index) => {
    const logged = active.exercises[index]
    const variant = resolveVariant(exercise, active.mode, logged?.slot ?? 'primary')
    return {
      exerciseId: exercise.id,
      name: variant.name,
      equipment: variant.equipment,
      logKind: exercise.logKind,
      sets: logged?.sets ?? [],
    }
  })
}

export function updateActiveExercise(
  active: ActiveWorkout,
  index: number,
  patch: Partial<ActiveExercise>,
): ActiveWorkout {
  return {
    ...active,
    exercises: active.exercises.map((exercise, i) => (i === index ? { ...exercise, ...patch } : exercise)),
  }
}
