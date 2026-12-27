import type {
  BlockKind,
  DayPlan,
  ExerciseDef,
  LogKind,
  ProgramDef,
  ProgramId,
  Variant,
  WeekPlan,
  WorkoutDef,
} from '../types'

export function v(name: string, equipment: string, cue: string): Variant {
  return { name, equipment, cue }
}

interface Extras {
  altHome?: Variant
  altGym?: Variant
  logKind?: LogKind
}

export function ex(
  id: string,
  block: BlockKind,
  sets: number,
  target: string,
  restSec: number,
  home: Variant,
  gym: Variant,
  extras: Extras = {},
): ExerciseDef {
  return {
    id,
    block,
    sets,
    target,
    restSec,
    logKind: extras.logKind ?? 'reps',
    home,
    gym,
    altHome: extras.altHome,
    altGym: extras.altGym,
  }
}

export function workout(
  id: string,
  name: string,
  focus: string,
  minutes: number,
  kind: WorkoutDef['kind'],
  exercises: ExerciseDef[],
  note?: string,
): WorkoutDef {
  return { id, name, focus, minutes, kind, exercises, note }
}

export function day(weekday: number, workoutId: string | null, label: string): DayPlan {
  return { weekday, workoutId, label }
}

function bumpSets(exercise: ExerciseDef, week: number): ExerciseDef {
  if (exercise.block !== 'main') return exercise
  const extra = week >= 3 ? 1 : 0
  return { ...exercise, sets: exercise.sets + extra }
}

function scaleRunTarget(exercise: ExerciseDef, week: number): ExerciseDef {
  if (exercise.logKind !== 'run') return exercise
  const match = exercise.target.match(/([\d.]+)\s*mi/i)
  if (!match) return exercise
  const base = Number(match[1])
  const miles = Math.round((base + (week - 1) * 0.75) * 10) / 10
  return { ...exercise, target: exercise.target.replace(match[0], `${miles} mi`) }
}

export function expandProgram(input: {
  id: ProgramId
  name: string
  shortName: string
  tagline: string
  description: string
  note?: string
  themes: [string, string, string, string]
  template: DayPlan[]
  bases: WorkoutDef[]
}): ProgramDef {
  const weeks: WeekPlan[] = []
  const workouts: Record<string, WorkoutDef> = {}

  for (let week = 1; week <= 4; week += 1) {
    const days = input.template.map((item) => {
      if (!item.workoutId) return { ...item }
      return { ...item, workoutId: `${item.workoutId}-w${week}` }
    })
    weeks.push({ week, theme: input.themes[week - 1], days })

    for (const base of input.bases) {
      const id = `${base.id}-w${week}`
      workouts[id] = {
        ...base,
        id,
        name: week === 4 && base.kind === 'lift' ? `${base.name} · Peak` : base.name,
        exercises: base.exercises.map((exercise) =>
          scaleRunTarget(bumpSets(exercise, week), week),
        ),
      }
    }
  }

  return {
    id: input.id,
    name: input.name,
    shortName: input.shortName,
    tagline: input.tagline,
    description: input.description,
    note: input.note,
    weeks,
    workouts,
  }
}
