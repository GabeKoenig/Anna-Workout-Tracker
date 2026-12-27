import type { TabId } from '../types'

const TABS: { id: TabId; label: string }[] = [
  { id: 'plan', label: 'Plan' },
  { id: 'teams', label: 'Teams' },
  { id: 'progress', label: 'Progress' },
  { id: 'settings', label: 'Settings' },
]

export function BottomNav({ tab, onChange }: { tab: TabId; onChange: (tab: TabId) => void }) {
  return (
    <nav className="bottom-nav" aria-label="Primary">
      {TABS.map((item) => (
        <button
          key={item.id}
          type="button"
          className={tab === item.id ? 'nav-btn active' : 'nav-btn'}
          data-testid={`tab-${item.id}`}
          onClick={() => onChange(item.id)}
        >
          <span className="nav-dot" />
          {item.label}
        </button>
      ))}
    </nav>
  )
}
