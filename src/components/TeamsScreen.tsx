import { PROGRAMS } from '../data'
import { useStore } from '../store'

export function TeamsScreen() {
  const { state, setProgram } = useStore()

  return (
    <section className="screen">
      <header className="topbar">
        <div>
          <p className="eyebrow">Switch anytime</p>
          <h1>Teams</h1>
        </div>
      </header>
      <p className="lede">
        Four complete plans. Your logs stay with you when you switch. The new team starts on this week’s plan.
      </p>
      <div className="stack">
        {PROGRAMS.map((program) => {
          const active = program.id === state.activeProgramId
          return (
            <article key={program.id} className={`team-card${active ? ' active' : ''}`}>
              <p className="eyebrow">{active ? 'Active team' : 'Available'}</p>
              <h2>{program.name}</h2>
              <p className="muted">{program.tagline}</p>
              <p>{program.description}</p>
              {program.note ? <p className="note">{program.note}</p> : null}
              <button
                type="button"
                className={active ? 'ghost-btn' : 'primary-btn'}
                data-testid={`program-${program.id}`}
                onClick={() => setProgram(program.id)}
              >
                {active ? 'Currently training' : 'Make this my team'}
              </button>
            </article>
          )
        })}
      </div>
    </section>
  )
}
