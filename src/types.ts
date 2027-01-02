export type Mode = 'home' | 'gym'
export type ProgramId = 'prenatal' | 'strength' | 'pilates' | 'half'
export type BlockKind = 'warmup' | 'main' | 'finisher'
export type LogKind = 'reps' | 'time' | 'run'
export type TabId = 'plan' | 'teams' | 'progress' | 'settings'
export type VariantSlot = 'primary' | 'alt'

export interface Variant {
  name: string
  equipment: string
  cue: string
}

export interface ExerciseDef {
  id: string
  block: BlockKind
  sets: number
  target: string
  restSec: number
  logKind: LogKind
  home: Variant
  gym: Variant
  altHome?: Variant
  altGym?: Variant
}

export interface WorkoutDef {
  id: string
  name: string
  focus: string
  minutes: number
  kind: 'lift' | 'run' | 'mobility' | 'recovery'
  note?: string
  exercises: ExerciseDef[]
}

export interface DayPlan {
  weekday: number
  workoutId: string | null
  label: string
}

export interface WeekPlan {
  week: number
  theme: string
  days: DayPlan[]
}

export interface ProgramDef {
  id: ProgramId
  name: string
  shortName: string
  tagline: string
  description: string
  note?: string
  weeks: WeekPlan[]
  workouts: Record<string, WorkoutDef>
}

export interface SetLog {
  weight: number | null
  reps: number | null
  seconds: number | null
  distance: number | null
  completed: boolean
}

export interface LoggedExercise {
  exerciseId: string
  name: string
  equipment: string
  logKind: LogKind
  sets: SetLog[]
}

export interface WorkoutLog {
  id: string
  date: string
  programId: ProgramId
  workoutId: string
  workoutName: string
  mode: Mode
  startedAt: string
  completedAt: string
  durationSec: number
  exercises: LoggedExercise[]
  scheduledDate?: string
  scheduledLabel?: string
}

export interface ActiveExercise {
  exerciseId: string
  slot: VariantSlot
  sets: SetLog[]
}

export interface ActiveWorkout {
  programId: ProgramId
  workoutId: string
  date: string
  mode: Mode
  startedAt: string
  exercises: ActiveExercise[]
}

export interface PersonalRecord {
  exerciseName: string
  weight: number
  reps: number
  date: string
  logId: string
}

export interface AppState {
  version: 1
  activeProgramId: ProgramId
  mode: Mode
  weeklyGoal: number
  programStarts: Record<ProgramId, string>
  logs: WorkoutLog[]
  activeWorkout: ActiveWorkout | null
}
