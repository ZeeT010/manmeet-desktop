import {
  achievements,
  certifications,
  degree,
  experience,
  leadership,
  profile,
  projects,
  research,
  schooling,
  skills,
} from '../data/content'

export interface Entry {
  title: string
  where: string
  route: string
  text: string
}

const entries: Entry[] = [
  {
    title: profile.name,
    where: 'About Me',
    route: 'about',
    text: `${profile.summary} ${profile.direction} ${profile.location} photo introduction biography`,
  },
  {
    title: degree.title,
    where: 'Education',
    route: 'education',
    text: `${degree.school} ${degree.period}. ${degree.status}. CGPA ${degree.cgpa}. Coursework: ${degree.coursework.join(', ')} university college degree`,
  },
  ...schooling.map((s) => ({
    title: `${s.level}, ${s.school}`,
    where: 'Education',
    route: 'education',
    text: `${s.board} ${s.date} ${s.score} school`,
  })),
  ...experience.map((j) => ({
    title: `${j.title}, ${j.place}`,
    where: 'Experience',
    route: 'experience',
    text: `${j.period}. ${j.intro} ${j.points.join(' ')} internship work job`,
  })),
  ...projects.map((p) => ({
    title: p.name,
    where: 'Projects',
    route: `projects/${p.slug}`,
    text: `${p.summary} ${p.how.join(' ')} ${p.tech.join(', ')} project`,
  })),
  {
    title: leadership.title,
    where: 'Leadership',
    route: 'leadership',
    text: `${leadership.place}. ${leadership.period}. ${leadership.intro} ${leadership.groups.flatMap((g) => g.points).join(' ')}`,
  },
  ...skills.map((s) => ({
    title: s.group,
    where: 'Technical Skills',
    route: 'skills',
    text: `${s.items.join(', ')} skills`,
  })),
  ...certifications.map((c) => ({
    title: c.name,
    where: 'Certifications',
    route: 'certifications',
    text: `${c.issuer} ${c.code} certificate course`,
  })),
  {
    title: 'Research interests',
    where: 'Research',
    route: 'research',
    text: `${research.interests.map((i) => i.name).join(', ')}. ${research.intro}`,
  },
  ...achievements.map((a) => ({
    title: a.title,
    where: 'Achievements',
    route: 'achievements',
    text: a.text,
  })),
  {
    title: 'Contact Manmeet',
    where: 'Contact',
    route: 'contact',
    text: `${profile.email} LinkedIn GitHub email message hire`,
  },
  { title: 'My Resume.pdf', where: 'Desktop', route: 'resume', text: 'Download the resume CV as a PDF' },
]

export function search(query: string): Entry[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!words.length) return []
  return entries
    .map((entry) => {
      const title = entry.title.toLowerCase()
      const rest = `${entry.where} ${entry.text}`.toLowerCase()
      let score = 0
      for (const w of words) {
        if (title.includes(w)) score += 3
        else if (rest.includes(w)) score += 1
        else return { entry, score: 0 }
      }
      return { entry, score }
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.entry)
    .slice(0, 8)
}
