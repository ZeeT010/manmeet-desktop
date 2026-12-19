import { useCallback, useEffect, useReducer, useState } from 'react'
import { Desktop } from './components/Desktop'
import { SearchPanel } from './components/SearchPanel'
import { Taskbar } from './components/Taskbar'
import { Window } from './components/Window'
import { infoFor, isRoute } from './data/folders'
import { activeWindow, emptyDesktop, reducer, routeOf } from './lib/windows'

const routeFromUrl = () => {
  const route = location.hash.replace(/^#\/?/, '')
  return isRoute(route) ? route : null
}

function useViewport() {
  const read = () => ({ w: window.innerWidth, h: window.innerHeight })
  const [size, setSize] = useState(read)
  useEffect(() => {
    const onResize = () => setSize(read())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return size
}

export function App() {
  const [state, dispatch] = useReducer(reducer, emptyDesktop, (s) => {
    const route = routeFromUrl()
    return route ? reducer(s, { type: 'open', route }) : s
  })
  const [searching, setSearching] = useState(false)
  const viewport = useViewport()
  const mobile = viewport.w < 768
  const active = activeWindow(state.wins)
  const route = active ? routeOf(active) : ''

  const open = useCallback((r: string) => dispatch({ type: 'open', route: r }), [])

  // The address always names the folder in front, so it can be shared and the
  // browser's own Back button works.
  useEffect(() => {
    const hash = route ? `#/${route}` : ''
    if (location.hash !== hash) history.pushState(null, '', hash || location.pathname + location.search)
    document.title = route ? `${infoFor(route).label} – Manmeet’s Desktop` : 'Manmeet’s Desktop'
  }, [route])

  useEffect(() => {
    const onPop = () => {
      const r = routeFromUrl()
      dispatch(r ? { type: 'open', route: r } : { type: 'desktop' })
    }
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearching(true)
      }
    }
    window.addEventListener('popstate', onPop)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('popstate', onPop)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden bg-wall">
      <Desktop mobile={mobile} open={open} />
      {state.wins.map((w) => (
        <Window key={w.id} win={w} active={w.id === active?.id} mobile={mobile} viewport={viewport} dispatch={dispatch} />
      ))}
      <Taskbar
        wins={state.wins}
        activeId={active?.id}
        mobile={mobile}
        dispatch={dispatch}
        onSearch={() => setSearching(true)}
      />
      {searching && <SearchPanel onClose={() => setSearching(false)} open={open} />}
    </div>
  )
}
