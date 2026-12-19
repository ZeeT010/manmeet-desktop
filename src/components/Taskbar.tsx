import { useEffect, useState, type Dispatch } from 'react'
import { Monitor, Search } from 'lucide-react'
import { infoFor } from '../data/folders'
import { routeOf, type Action, type Win } from '../lib/windows'

function Clock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  return (
    <time dateTime={now.toISOString()} className="shrink-0 px-3 text-right text-xs leading-tight tabular-nums">
      <span className="block text-sm font-semibold">
        {now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
      </span>
      <span className="text-[#c9c7bf]">
        {now.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
      </span>
    </time>
  )
}

interface Props {
  wins: Win[]
  activeId?: number
  mobile: boolean
  dispatch: Dispatch<Action>
  onSearch: () => void
}

export function Taskbar({ wins, activeId, mobile, dispatch, onSearch }: Props) {
  return (
    <footer className="taskbar">
      <button className="task-btn" onClick={() => dispatch({ type: 'desktop' })} title="Show the desktop">
        <Monitor size={18} aria-hidden="true" />
        Desktop
      </button>
      <button className="task-btn" onClick={onSearch} title="Search (Ctrl K)">
        <Search size={18} aria-hidden="true" />
        Search
      </button>
      <nav aria-label="Open windows" className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto px-2">
        {!mobile &&
          wins
            .filter((w) => !w.closing)
            .map((w) => {
              const { label, icon: Icon } = infoFor(routeOf(w))
              const active = w.id === activeId
              return (
                <button
                  key={w.id}
                  className="task-btn task-win"
                  aria-pressed={active}
                  title={label}
                  onClick={() => dispatch({ type: active ? 'minimize' : 'focus', id: w.id })}
                >
                  <Icon size={16} className="shrink-0" aria-hidden="true" />
                  <span className="truncate">{label}</span>
                </button>
              )
            })}
      </nav>
      <Clock />
    </footer>
  )
}
