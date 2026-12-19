import { createContext, useContext } from 'react'

/** A window is a small browser over routes such as "projects/phishing-website-detection". */
export interface Win {
  id: number
  history: string[]
  at: number
  x: number
  y: number
  w: number
  h: number
  z: number
  minimized: boolean
  maximized: boolean
  closing: boolean
}

export interface DesktopState {
  wins: Win[]
  nextId: number
  topZ: number
}

export type Action =
  | { type: 'open'; route: string }
  | { type: 'go'; id: number; route: string }
  | { type: 'step'; id: number; by: 1 | -1 }
  | { type: 'focus' | 'minimize' | 'maximize' | 'close' | 'remove'; id: number }
  | { type: 'place'; id: number; box: Partial<Pick<Win, 'x' | 'y' | 'w' | 'h'>> }
  | { type: 'desktop' }

export const TASKBAR = 56
export const MIN_W = 360
export const MIN_H = 280

export const emptyDesktop: DesktopState = { wins: [], nextId: 1, topZ: 1 }
export const routeOf = (w: Win) => w.history[w.at]
const root = (route: string) => route.split('/')[0]

function push(w: Win, route: string): Win {
  if (routeOf(w) === route) return w
  const history = [...w.history.slice(0, w.at + 1), route]
  return { ...w, history, at: history.length - 1 }
}

function newWindow(state: DesktopState, route: string): Win {
  const vw = window.innerWidth
  const vh = window.innerHeight - TASKBAR
  const w = Math.min(root(route) === 'about' ? 1000 : 900, vw - 48)
  const h = Math.min(root(route) === 'about' ? 700 : 620, vh - 40)
  const shift = (state.wins.filter((x) => !x.closing).length % 5) * 28
  return {
    id: state.nextId,
    history: [route],
    at: 0,
    x: Math.max(16, Math.min((vw - w) / 2 + shift, vw - w - 16)),
    y: Math.max(12, Math.min((vh - h) / 2 - 24 + shift, vh - h - 12)),
    w,
    h,
    z: state.topZ + 1,
    minimized: false,
    maximized: false,
    closing: false,
  }
}

export function reducer(state: DesktopState, a: Action): DesktopState {
  const edit = (id: number, fn: (w: Win) => Win): DesktopState => ({
    ...state,
    wins: state.wins.map((w) => (w.id === id ? fn(w) : w)),
  })
  const raise = (s: DesktopState, id: number): DesktopState => ({
    ...s,
    topZ: s.topZ + 1,
    wins: s.wins.map((w) => (w.id === id ? { ...w, z: s.topZ + 1, minimized: false } : w)),
  })

  switch (a.type) {
    case 'open': {
      const live = state.wins.filter((w) => !w.closing)
      const match =
        live.find((w) => routeOf(w) === a.route) ?? live.find((w) => root(routeOf(w)) === root(a.route))
      if (match) return raise(edit(match.id, (w) => push(w, a.route)), match.id)
      return {
        wins: [...state.wins, newWindow(state, a.route)],
        nextId: state.nextId + 1,
        topZ: state.topZ + 1,
      }
    }
    case 'go':
      return edit(a.id, (w) => push(w, a.route))
    case 'step':
      return edit(a.id, (w) => ({ ...w, at: Math.max(0, Math.min(w.history.length - 1, w.at + a.by)) }))
    case 'focus':
      return raise(state, a.id)
    case 'minimize':
      return edit(a.id, (w) => ({ ...w, minimized: true }))
    case 'maximize':
      return raise(edit(a.id, (w) => ({ ...w, maximized: !w.maximized })), a.id)
    case 'close':
      return edit(a.id, (w) => ({ ...w, closing: true }))
    case 'remove':
      return { ...state, wins: state.wins.filter((w) => w.id !== a.id) }
    case 'place':
      return edit(a.id, (w) => ({ ...w, ...a.box }))
    case 'desktop':
      return { ...state, wins: state.wins.map((w) => ({ ...w, minimized: true })) }
  }
}

export function activeWindow(wins: Win[]): Win | undefined {
  return wins
    .filter((w) => !w.minimized && !w.closing)
    .reduce<Win | undefined>((top, w) => (!top || w.z > top.z ? w : top), undefined)
}

/** Lets content inside a window move that window to another folder. */
export const GoContext = createContext<(route: string) => void>(() => {})
export const useGo = () => useContext(GoContext)
