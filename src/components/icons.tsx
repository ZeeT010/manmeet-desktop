import { Mail, User, type LucideIcon } from 'lucide-react'
import type { Shortcut } from '../data/folders'

export function GithubMark({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  )
}

export function LinkedinMark({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM2.8 9.8h4.36V21H2.8V9.8Zm7 0h4.18v1.53h.06c.58-1.05 2-2.05 4.13-2.05 4.42 0 5.03 2.8 5.03 6.43V21h-4.36v-4.67c0-1.12-.02-2.55-1.6-2.55-1.62 0-1.87 1.21-1.87 2.47V21H9.8V9.8Z" />
    </svg>
  )
}

/** The charcoal folder. Its front panel tips open on hover (see .folder in styles.css). */
export function FolderArt({ icon: Icon, size = 72 }: { icon: LucideIcon; size?: number }) {
  return (
    <span className="folder" style={{ width: size, height: size * 0.8 }} aria-hidden="true">
      <span className="folder-back" />
      <span className="folder-paper" />
      <span className="folder-front">
        <Icon size={size * 0.31} strokeWidth={1.6} />
      </span>
    </span>
  )
}

/** A sheet of paper with a folded corner, for files and shortcuts. */
export function FileArt({ kind, size = 72 }: { kind: Shortcut['kind']; size?: number }) {
  const s = size * 0.36
  return (
    <span className="file" style={{ width: size * 0.64, height: size * 0.8 }} aria-hidden="true">
      <svg viewBox="0 0 46 58" className="absolute inset-0 h-full w-full">
        <path d="M2 1h29l13 13v41a2 2 0 0 1-2 2H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1Z" fill="#fbfaf7" stroke="#b9b7ae" />
        <path d="M31 1v11a2 2 0 0 0 2 2h11Z" fill="#dddbd3" stroke="#b9b7ae" strokeLinejoin="round" />
      </svg>
      <span className="relative mt-[22%] grid place-items-center">
        {kind === 'pdf' && (
          <span className="bg-accent px-1 font-bold text-white" style={{ fontSize: size * 0.17 }}>
            PDF
          </span>
        )}
        {kind === 'mail' && <Mail size={s} strokeWidth={1.6} />}
        {kind === 'person' && <User size={s} strokeWidth={1.6} />}
        {kind === 'github' && <GithubMark size={s} />}
        {kind === 'linkedin' && <LinkedinMark size={s} />}
      </span>
    </span>
  )
}
