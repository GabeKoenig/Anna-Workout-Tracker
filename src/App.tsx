import { useMemo, useState } from 'react'
import { BottomNav } from './components/BottomNav'
import { LogDetailSheet } from './components/LogDetailSheet'
import { PlanScreen } from './components/PlanScreen'
import { ProgressScreen } from './components/ProgressScreen'
import { SettingsScreen } from './components/SettingsScreen'
import { TeamsScreen } from './components/TeamsScreen'
import { WorkoutScreen } from './components/WorkoutScreen'
import { getProgram } from './data'
import { isoDate, programWeekNumber, weekdayIndex } from './lib/dates'
import { findWorkout, startActiveWorkout } from './lib/workout'
import { useStore } from './store'
import type { TabId, WorkoutLog } from './types'

export default function App() {
  const { state, setActiveWorkout } = useStore()
  const [tab, setTab] = useState<TabId>('plan')
  const [selectedDate, setSelectedDate] = useState(() => new Date())
  const [inWorkout, setInWorkout] = useState(Boolean(state.activeWorkout))
  const [detail, setDetail] = useState<WorkoutLog | null>(null)

  const selectedWorkout = useMemo(() => {
    const program = getProgram(state.activeProgramId)
    const week = programWeekNumber(
      state.programStarts[program.id],
      selectedDate,
      program.weeks.length,
    )
    const day = program.weeks[week - 1].days[weekdayIndex(selectedDate)]
    return day.workoutId ? findWorkout(program.id, day.workoutId) : undefined
  }, [selectedDate, state.activeProgramId, state.programStarts])

  function startWorkout() {
    if (!selectedWorkout) return
    const date = isoDate(selectedDate)
    if (
      state.activeWorkout &&
      state.activeWorkout.workoutId === selectedWorkout.id &&
      state.activeWorkout.date === date
    ) {
      setInWorkout(true)
      return
    }
    setActiveWorkout(startActiveWorkout(state.activeProgramId, selectedWorkout, date, state.mode))
    setInWorkout(true)
  }

  if (inWorkout) {
    return (
      <div className="app-shell workout-shell">
        <WorkoutScreen
          onClose={() => {
            setInWorkout(false)
            setTab('plan')
          }}
        />
      </div>
    )
  }

  return (
    <div className="app-shell">
      {tab === 'plan' ? (
        <PlanScreen
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          onStart={startWorkout}
          onOpenLog={(id) => setDetail(state.logs.find((log) => log.id === id) ?? null)}
        />
      ) : null}
      {tab === 'teams' ? <TeamsScreen /> : null}
      {tab === 'progress' ? <ProgressScreen onOpenLog={setDetail} /> : null}
      {tab === 'settings' ? <SettingsScreen /> : null}
      <BottomNav tab={tab} onChange={setTab} />
      {detail ? <LogDetailSheet log={detail} onClose={() => setDetail(null)} /> : null}
    </div>
  )
}
