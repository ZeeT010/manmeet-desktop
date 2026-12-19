import { memo, useEffect, useMemo, useRef, useState, type Dispatch, type PointerEvent } from 'react'
import { ArrowLeft, ArrowRight, ChevronRight, Copy, Minus, Square, X } from 'lucide-react'
import { folders, infoFor, resumeEntry } from '../data/folders'
import { GoContext, MIN_H, MIN_W, TASKBAR, routeOf, type Action, type Win } from '../lib/windows'
import { Page } from '../views/Page'

interface Props {
  win: Win
  active: boolean
  mobile: boolean
  viewport: { w: number; h: number }
  dispatch: Dispatch<Action>
}

const WindowContent = memo(Page)

export function Window({ win, active, mobile, viewport, dispatch }: Props) {
  const route = routeOf(win)
  const { label, icon: Icon } = infoFor(route)
  const ref = useRef<HTMLElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const [dragging, setDragging] = useState(false)
  const { id } = win
  const full = mobile || win.maximized

  const go = useMemo(() => (r: string) => dispatch({ type: 'go', id, route: r }), [dispatch, id])

  // Move keyboard focus into the window that comes to the front.
  useEffect(() => {
    if (active && !ref.current?.contains(document.activeElement)) ref.current?.focus({ preventScroll: true })
  }, [active])

  useEffect(() => {
    scroller.current?.scrollTo(0, 0)
  }, [route])

  useEffect(() => {
    if (!win.closing) return
    const t = setTimeout(() => dispatch({ type: 'remove', id }), 150)
    return () => clearTimeout(t)
  }, [win.closing, dispatch, id])

  // Keep the window reachable when the browser is resized.
  const maxH = viewport.h - TASKBAR
  const w = Math.min(win.w, viewport.w - 16)
  const h = Math.min(win.h, maxH - 8)
  const x = Math.min(Math.max(win.x, 120 - w), viewport.w - 120)
  const y = Math.min(Math.max(win.y, 0), maxH - 48)
  const box = full ? { left: 0, top: 0, width: viewport.w, height: maxH } : { left: x, top: y, width: w, height: h }

  function track(e: PointerEvent<HTMLElement>, mode: 'move' | 'size') {
    if (full || e.button !== 0) return
    if (mode === 'move' && (e.target as HTMLElement).closest('button')) return
    const target = e.currentTarget
    const sx = e.clientX
    const sy = e.clientY
    target.setPointerCapture(e.pointerId)
    setDragging(true)
    const move = (ev: globalThis.PointerEvent) => {
      const dx = ev.clientX - sx
      const dy = ev.clientY - sy
      dispatch({
        type: 'place',
        id,
        box:
          mode === 'move'
            ? {
                x: Math.min(Math.max(x + dx, 120 - w), viewport.w - 120),
                y: Math.min(Math.max(y + dy, 0), maxH - 48),
              }
            : { w: Math.max(MIN_W, w + dx), h: Math.max(MIN_H, h + dy) },
      })
    }
    const end = () => {
      setDragging(false)
      target.removeEventListener('pointermove', move)
      target.removeEventListener('pointerup', end)
      target.removeEventListener('pointercancel', end)
    }
    target.addEventListener('pointermove', move)
    target.addEventListener('pointerup', end)
    target.addEventListener('pointercancel', end)
  }

  const parent = route.includes('/') ? route.split('/')[0] : null
  const canBack = win.at > 0 || mobile
  const back = () => dispatch(win.at > 0 ? { type: 'step', id, by: -1 } : { type: 'close', id })

  return (
    <section
      ref={ref}
      role="dialog"
      aria-label={label}
      tabIndex={-1}
      inert={win.minimized || win.closing}
      data-active={active}
      className={`window ${full ? 'window-full' : ''} ${dragging ? 'window-dragging' : ''} ${
        win.minimized ? 'window-minimized' : ''
      } ${win.closing ? 'window-closing' : ''}`}
      style={{ ...box, zIndex: win.z }}
      onPointerDownCapture={() => !active && dispatch({ type: 'focus', id })}
    >
      <header
        className="flex h-11 shrink-0 touch-none items-center border-b border-line pl-4 select-none"
        onPointerDown={(e) => track(e, 'move')}
        onDoubleClick={(e) =>
          !mobile && !(e.target as HTMLElement).closest('button') && dispatch({ type: 'maximize', id })
        }
      >
        <Icon size={16} strokeWidth={1.75} className={active ? 'text-accent' : 'text-mute'} aria-hidden="true" />
        <h2 className="ml-2.5 min-w-0 flex-1 truncate text-sm font-semibold">{label}</h2>
        {!mobile && (
          <>
            <button className="win-btn" aria-label={`Minimize ${label}`} title="Minimize" onClick={() => dispatch({ type: 'minimize', id })}>
              <Minus size={16} />
            </button>
            <button
              className="win-btn"
              aria-label={`${win.maximized ? 'Restore' : 'Maximize'} ${label}`}
              title={win.maximized ? 'Restore' : 'Maximize'}
              onClick={() => dispatch({ type: 'maximize', id })}
            >
              {win.maximized ? <Copy size={14} className="-scale-x-100" /> : <Square size={13} />}
            </button>
          </>
        )}
        <button className="win-btn win-close" aria-label={`Close ${label}`} title="Close" onClick={() => dispatch({ type: 'close', id })}>
          <X size={18} />
        </button>
      </header>

      <nav aria-label="Window" className="flex h-12 shrink-0 items-center gap-1 border-b border-line bg-panel px-2 text-sm">
        <button className="tool-btn" disabled={!canBack} onClick={back}>
          <ArrowLeft size={17} aria-hidden="true" />
          Back
        </button>
        {!mobile && (
          <button
            className="tool-btn"
            aria-label="Forward"
            disabled={win.at >= win.history.length - 1}
            onClick={() => dispatch({ type: 'step', id, by: 1 })}
          >
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        )}
        <span className="mx-1 h-5 w-px bg-line" />
        <ol className="flex min-w-0 items-center">
          <li>
            <button className="crumb" onClick={() => dispatch({ type: 'desktop' })}>
              Desktop
            </button>
          </li>
          {parent && (
            <li className="flex items-center">
              <ChevronRight size={14} className="text-mute" aria-hidden="true" />
              <button className="crumb" onClick={() => go(parent)}>
                {infoFor(parent).label}
              </button>
            </li>
          )}
          <li className="flex min-w-0 items-center" aria-current="page">
            <ChevronRight size={14} className="shrink-0 text-mute" aria-hidden="true" />
            <span className="truncate px-1.5 font-medium">{label}</span>
          </li>
        </ol>
      </nav>

      <div className="flex min-h-0 flex-1">
        <nav aria-label="Folders" className="side-nav">
          {[...folders, resumeEntry].map((f) => (
            <button
              key={f.route}
              className="side-link"
              aria-current={(parent ?? route) === f.route ? 'page' : undefined}
              onClick={() => go(f.route)}
            >
              <f.icon size={16} strokeWidth={1.7} aria-hidden="true" />
              {f.label}
            </button>
          ))}
        </nav>
        <div ref={scroller} className="@container min-w-0 flex-1 overflow-y-auto overscroll-contain" tabIndex={0} role="region" aria-label={`${label} content`}>
          <GoContext.Provider value={go}>
            <WindowContent route={route} />
          </GoContext.Provider>
        </div>
      </div>

      {!full && <span className="resize-grip" onPointerDown={(e) => track(e, 'size')} aria-hidden="true" />}
    </section>
  )
}
