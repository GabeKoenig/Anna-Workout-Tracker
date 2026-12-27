import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { exportBackup, loadState, parseState, saveState } from './lib/storage'
import type { ActiveWorkout, AppState, Mode, ProgramId, WorkoutLog } from './types'

interface StoreValue {
  state: AppState
  setProgram: (id: ProgramId) => void
  setMode: (mode: Mode) => void
  setWeeklyGoal: (goal: number) => void
  setActiveWorkout: (workout: ActiveWorkout | null) => void
  completeWorkout: (log: WorkoutLog) => void
  importBackup: (raw: unknown) => boolean
  downloadBackup: () => void
  resetLogs: () => void
}

export const StoreContext = createContext<StoreValue | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => loadState())

  useEffect(() => {
    saveState(state)
  }, [state])

  const value = useMemo<StoreValue>(
    () => ({
      state,
      setProgram: (id) => setState((prev) => ({ ...prev, activeProgramId: id })),
      setMode: (mode) =>
        setState((prev) => ({
          ...prev,
          mode,
          activeWorkout: prev.activeWorkout ? { ...prev.activeWorkout, mode } : null,
        })),
      setWeeklyGoal: (goal) =>
        setState((prev) => ({ ...prev, weeklyGoal: Math.min(7, Math.max(1, goal)) })),
      setActiveWorkout: (workout) => setState((prev) => ({ ...prev, activeWorkout: workout })),
      completeWorkout: (log) =>
        setState((prev) => ({
          ...prev,
          logs: [...prev.logs, log],
          activeWorkout: null,
        })),
      importBackup: (raw) => {
        const parsed = parseState(raw)
        if (!parsed) return false
        setState(parsed)
        return true
      },
      downloadBackup: () => exportBackup(state),
      resetLogs: () =>
        setState((prev) => ({
          ...prev,
          logs: [],
          activeWorkout: null,
        })),
    }),
    [state],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore(): StoreValue {
  const value = useContext(StoreContext)
  if (!value) throw new Error('Store missing')
  return value
}
