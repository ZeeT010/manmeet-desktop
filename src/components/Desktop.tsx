import { ChevronRight, ExternalLink } from 'lucide-react'
import { folders, shortcuts, type Shortcut } from '../data/folders'
import { FileArt, FolderArt } from './icons'
import { Wallpaper } from './Wallpaper'

interface Props {
  mobile: boolean
  open: (route: string) => void
}

function ShortcutLink({ item, open, className, children }: { item: Shortcut; open: Props['open']; className: string; children: React.ReactNode }) {
  return item.href ? (
    <a className={className} href={item.href} target="_blank" rel="noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <button className={className} onClick={() => open(item.route!)}>
      {children}
    </button>
  )
}

export function Desktop({ mobile, open }: Props) {
  return mobile ? <MobileDesktop open={open} /> : <WideDesktop open={open} />
}

function WideDesktop({ open }: Pick<Props, 'open'>) {
  return (
    <main className="absolute inset-x-0 top-0 bottom-14 flex overflow-y-auto">
      <div className="icon-grid">
        {folders.map((f) => (
          <button key={f.route} className="desk-icon" onClick={() => open(f.route)}>
            <FolderArt icon={f.icon} />
            <span>{f.label}</span>
          </button>
        ))}
        {shortcuts.map((s) => (
          <ShortcutLink key={s.label} item={s} open={open} className="desk-icon">
            <FileArt kind={s.kind} />
            <span>{s.label}</span>
          </ShortcutLink>
        ))}
      </div>
      <div className="flex min-h-[560px] min-w-0 flex-1 flex-col">
        <Wallpaper />
        <div className="pr-12 pb-10 pl-6">
          <h1 className="welcome">Welcome to Manmeet’s Desktop.</h1>
          <p className="mt-4 text-lg text-mute">Click any folder to open it.</p>
        </div>
      </div>
    </main>
  )
}

function MobileDesktop({ open }: Pick<Props, 'open'>) {
  return (
    <main className="absolute inset-x-0 top-0 bottom-14 overflow-y-auto">
      <div className="h-36">
        <Wallpaper />
      </div>
      <div className="px-5 pb-6">
        <h1 className="welcome">Welcome to Manmeet’s Desktop.</h1>
        <p className="mt-3 text-mute">Tap any folder to open it.</p>
      </div>
      <ul className="border-t border-line bg-paper">
        {folders.map((f) => (
          <li key={f.route}>
            <button className="file-row" onClick={() => open(f.route)}>
              <FolderArt icon={f.icon} size={48} />
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{f.label}</span>
                <span className="block text-sm text-mute">{f.hint}</span>
              </span>
              <ChevronRight size={20} className="text-mute" aria-hidden="true" />
            </button>
          </li>
        ))}
        {shortcuts.map((s) => (
          <li key={s.label}>
            <ShortcutLink item={s} open={open} className="file-row">
              <span className="grid w-12 place-items-center">
                <FileArt kind={s.kind} size={48} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{s.label}</span>
                <span className="block text-sm text-mute">{s.hint}</span>
              </span>
              {s.href ? (
                <ExternalLink size={18} className="text-mute" aria-hidden="true" />
              ) : (
                <ChevronRight size={20} className="text-mute" aria-hidden="true" />
              )}
            </ShortcutLink>
          </li>
        ))}
      </ul>
    </main>
  )
}
