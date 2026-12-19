import {
  Award,
  Briefcase,
  FileText,
  FlaskConical,
  Folder,
  GraduationCap,
  Mail,
  ScrollText,
  Trophy,
  User,
  Users,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { profile, projects } from './content'

export interface FolderInfo {
  route: string
  label: string
  hint: string
  icon: LucideIcon
}

export const folders: FolderInfo[] = [
  { route: 'about', label: 'About Me', hint: 'Who Manmeet is', icon: User },
  { route: 'education', label: 'Education', hint: 'University and school', icon: GraduationCap },
  { route: 'experience', label: 'Experience', hint: 'Internships', icon: Briefcase },
  { route: 'projects', label: 'Projects', hint: `${projects.length} things I have built`, icon: Folder },
  { route: 'leadership', label: 'Leadership', hint: 'IEEE Student Branch', icon: Users },
  { route: 'skills', label: 'Technical Skills', hint: 'Languages and tools', icon: Wrench },
  { route: 'certifications', label: 'Certifications', hint: 'Completed courses', icon: ScrollText },
  { route: 'research', label: 'Research', hint: 'Interests and lab work', icon: FlaskConical },
  { route: 'achievements', label: 'Achievements', hint: 'Milestones and events', icon: Trophy },
  { route: 'contact', label: 'Contact', hint: 'Say hello', icon: Mail },
]

export const resumeEntry: FolderInfo = {
  route: 'resume',
  label: 'My Resume.pdf',
  hint: 'Read or download',
  icon: FileText,
}

export interface Shortcut {
  label: string
  hint: string
  kind: 'pdf' | 'mail' | 'person' | 'github' | 'linkedin'
  route?: string
  href?: string
}

export const shortcuts: Shortcut[] = [
  { label: 'My Resume.pdf', hint: 'Read or download', kind: 'pdf', route: 'resume' },
  { label: 'Contact Me', hint: 'Email and links', kind: 'mail', route: 'contact' },
  { label: 'About Manmeet', hint: 'The short biography', kind: 'person', route: 'about' },
  ...(profile.github
    ? [{ label: 'GitHub', hint: 'Opens in a new tab', kind: 'github' as const, href: profile.github }]
    : []),
  { label: 'LinkedIn', hint: 'Opens in a new tab', kind: 'linkedin', href: profile.linkedin },
]

export function infoFor(route: string): { label: string; icon: LucideIcon } {
  if (route.startsWith('projects/')) {
    const p = projects.find((x) => x.slug === route.split('/')[1])
    return { label: p?.short ?? 'Projects', icon: Folder }
  }
  return [...folders, resumeEntry].find((f) => f.route === route) ?? { label: 'Folder', icon: Award }
}

export function isRoute(route: string): boolean {
  if (route.startsWith('projects/')) return projects.some((p) => `projects/${p.slug}` === route)
  return [...folders, resumeEntry].some((f) => f.route === route)
}
