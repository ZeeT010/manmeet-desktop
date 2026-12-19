import { useEffect, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import { infoFor } from '../data/folders'
import { search } from '../lib/search'

const ideas = ['Python', 'Phishing', 'IEEE', 'Certificate']

export function SearchPanel({ onClose, open }: { onClose: () => void; open: (route: string) => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState('')
  const [pick, setPick] = useState(0)
  const results = search(query)

  // A native modal dialog gives focus trapping, Escape and focus return.
  useEffect(() => {
    const d = ref.current!
    if (!d.open) d.showModal()
    return () => d.close()
  }, [])

  const choose = (route: string) => {
    onClose()
    open(route)
  }
  const change = (q: string) => {
    setQuery(q)
    setPick(0)
  }

  return (
    <dialog
      ref={ref}
      className="search"
      aria-label="Search Manmeet’s Desktop"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="flex items-center gap-3 border-b border-line pr-2 pl-4">
        <Search size={20} className="shrink-0 text-mute" aria-hidden="true" />
        <input
          autoFocus
          type="text"
          role="combobox"
          aria-label="Search"
          aria-expanded={results.length > 0}
          aria-controls="search-results"
          aria-activedescendant={results.length ? `result-${pick}` : undefined}
          autoComplete="off"
          placeholder="Search skills, projects, school…"
          className="h-14 min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-mute"
          value={query}
          onChange={(e) => change(e.target.value)}
          onKeyDown={(e) => {
            if (!results.length) return
            if (e.key === 'ArrowDown') setPick((pick + 1) % results.length)
            else if (e.key === 'ArrowUp') setPick((pick - 1 + results.length) % results.length)
            else if (e.key === 'Enter') choose(results[pick].route)
            else return
            e.preventDefault()
          }}
        />
        <button className="win-btn" aria-label="Close search" onClick={onClose}>
          <X size={18} />
        </button>
      </div>
      {!query.trim() && (
        <p className="flex flex-wrap items-center gap-2 p-4 text-sm text-mute">
          Try
          {ideas.map((i) => (
            <button key={i} className="btn-quiet" onClick={() => change(i)}>
              {i}
            </button>
          ))}
        </p>
      )}
      {query.trim() && !results.length && (
        <p className="p-5 text-mute" role="status">
          Nothing matches “{query.trim()}”. Try a shorter word, such as “python” or “school”.
        </p>
      )}
      <ul id="search-results" role="listbox" aria-label="Results" className="max-h-[50vh] overflow-y-auto">
        {results.map((r, i) => {
          const { icon: Icon } = infoFor(r.route)
          return (
            <li
              key={r.where + r.title}
              id={`result-${i}`}
              role="option"
              aria-selected={i === pick}
              className="flex cursor-pointer items-center gap-3 px-4 py-3 aria-selected:bg-panel"
              onPointerMove={() => setPick(i)}
              onClick={() => choose(r.route)}
            >
              <Icon size={18} strokeWidth={1.7} className="shrink-0 text-accent" aria-hidden="true" />
              <span className="min-w-0 flex-1 truncate font-medium">{r.title}</span>
              <span className="shrink-0 text-sm text-mute">{r.where}</span>
            </li>
          )
        })}
      </ul>
    </dialog>
  )
}
