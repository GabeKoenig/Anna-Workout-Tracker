import { useRef, useState } from 'react'
import { GYM_EQUIPMENT, HOME_EQUIPMENT } from '../data/equipment'
import { useStore } from '../store'
import { ModeToggle } from './ModeToggle'

export function SettingsScreen() {
  const { state, setMode, setWeeklyGoal, downloadBackup, importBackup, resetLogs } = useStore()
  const fileRef = useRef<HTMLInputElement>(null)
  const [message, setMessage] = useState('')

  return (
    <section className="screen">
      <header className="topbar">
        <div>
          <p className="eyebrow">Private to this phone</p>
          <h1>Settings</h1>
        </div>
      </header>

      <article className="panel">
        <h2>Training mode</h2>
        <p className="muted">
          Home is tailored to Anna’s exact kit. Gym is tailored to the Orem Rec Center floor.
        </p>
        <ModeToggle mode={state.mode} onChange={setMode} />
      </article>

      <article className="panel" data-testid="home-equipment">
        <h2>Home equipment</h2>
        <p className="muted">Home mode only uses these items. There is one 50 lb dumbbell and a pair of 10s.</p>
        <ul className="equip-list">
          {HOME_EQUIPMENT.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </article>

      <article className="panel" data-testid="gym-equipment">
        <h2>Gym equipment</h2>
        <p className="muted">Gym mode uses the Orem Rec Center setup.</p>
        <ul className="equip-list">
          {GYM_EQUIPMENT.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </article>

      <article className="panel">
        <h2>Weekly goal</h2>
        <p className="muted">A week counts toward your streak when you hit this many completed workouts.</p>
        <div className="stepper">
          <button type="button" onClick={() => setWeeklyGoal(state.weeklyGoal - 1)} aria-label="Decrease goal">
            −
          </button>
          <strong data-testid="weekly-goal">{state.weeklyGoal} / week</strong>
          <button type="button" onClick={() => setWeeklyGoal(state.weeklyGoal + 1)} aria-label="Increase goal">
            +
          </button>
        </div>
      </article>

      <article className="panel">
        <h2>Backup</h2>
        <p className="muted">Export a JSON file to keep a copy, or import one to move history to another device.</p>
        <button type="button" className="primary-btn" data-testid="export-backup" onClick={downloadBackup}>
          Export Backup (JSON)
        </button>
        <button type="button" className="ghost-btn" data-testid="import-backup" onClick={() => fileRef.current?.click()}>
          Import Backup (JSON)
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json"
          hidden
          onChange={async (event) => {
            const file = event.target.files?.[0]
            event.target.value = ''
            if (!file) return
            try {
              const raw = JSON.parse(await file.text()) as unknown
              setMessage(importBackup(raw) ? 'Backup imported.' : 'That file is not a valid Anna backup.')
            } catch {
              setMessage('Could not read that JSON file.')
            }
          }}
        />
        {message ? <p className="note">{message}</p> : null}
      </article>

      <article className="panel">
        <h2>Add to Home Screen</h2>
        <p className="muted">
          On iPhone, tap Share, then Add to Home Screen. Anna Workout opens full-screen and keeps working offline after the first visit.
        </p>
      </article>

      <article className="panel">
        <h2>Start fresh</h2>
        <p className="muted">Clears logged workouts on this device. Programs and settings stay.</p>
        <button
          type="button"
          className="ghost-btn danger"
          onClick={() => {
            if (window.confirm('Clear all workout logs on this device?')) resetLogs()
          }}
        >
          Clear workout history
        </button>
      </article>
    </section>
  )
}
