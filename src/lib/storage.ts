import { isoDate, mondayOf } from './dates'
import type { AppState, ProgramId } from '../types'

export const STORAGE_KEY = 'anna-workout-tracker-v1'

const PROGRAM_IDS: ProgramId[] = ['prenatal', 'strength', 'pilates', 'half']

export function defaultStarts(): Record<ProgramId, string> {
  const monday = isoDate(mondayOf(new Date()))
  return {
    prenatal: monday,
    strength: monday,
    pilates: monday,
    half: monday,
  }
}

export function emptyState(): AppState {
  return {
    version: 1,
    activeProgramId: 'prenatal',
    mode: 'home',
    weeklyGoal: 4,
    programStarts: defaultStarts(),
    logs: [],
    activeWorkout: null,
  }
}

function isProgramId(value: unknown): value is ProgramId {
  return typeof value === 'string' && PROGRAM_IDS.includes(value as ProgramId)
}

export function parseState(raw: unknown): AppState | null {
  if (!raw || typeof raw !== 'object') return null
  const data = raw as Partial<AppState>
  if (data.version !== 1) return null
  if (!isProgramId(data.activeProgramId)) return null
  if (data.mode !== 'home' && data.mode !== 'gym') return null
  if (typeof data.weeklyGoal !== 'number') return null
  if (!Array.isArray(data.logs)) return null

  const starts = defaultStarts()
  if (data.programStarts && typeof data.programStarts === 'object') {
    for (const id of PROGRAM_IDS) {
      const value = data.programStarts[id]
      if (typeof value === 'string') starts[id] = value
    }
  }

  return {
    version: 1,
    activeProgramId: data.activeProgramId,
    mode: data.mode,
    weeklyGoal: Math.min(7, Math.max(1, Math.round(data.weeklyGoal))),
    programStarts: starts,
    logs: data.logs,
    activeWorkout: data.activeWorkout ?? null,
  }
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyState()
    return parseState(JSON.parse(raw)) ?? emptyState()
  } catch {
    return emptyState()
  }
}

export function saveState(state: AppState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function exportBackup(state: AppState): void {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `anna-workout-backup-${isoDate()}.json`
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
