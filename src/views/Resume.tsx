import { Download } from 'lucide-react'
import {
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

const bare = (url: string) => url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')

/** The resume itself. The same markup is shown in the window and printed to the PDF. */
export function ResumeSheet() {
  return (
    <article className="sheet">
      <header>
        <h1>{profile.name}</h1>
        <p>
          {profile.location} · <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <br />
          <a href={profile.linkedin}>{bare(profile.linkedin)}</a>
          {profile.github && (
            <>
              {' '}
              · <a href={profile.github}>{bare(profile.github)}</a>
            </>
          )}
        </p>
      </header>
      <section>
        <h2>Profile</h2>
        <p>{profile.summary}</p>
      </section>
      <section>
        <h2>Education</h2>
        <div>
          <Row title={degree.title} date={degree.period} />
          <p>
            {degree.school}. CGPA: {degree.cgpa.charAt(0).toLowerCase() + degree.cgpa.slice(1)}.
          </p>
          <p>Coursework: {degree.coursework.join(', ')}.</p>
          {schooling.map((s) => (
            <Row key={s.level} title={`${s.level}, ${s.school}`} note={`${s.board}, ${s.score}`} date={s.date} />
          ))}
        </div>
      </section>
      <section>
        <h2>Experience</h2>
        <div>
          {experience.map((j) => (
            <div key={j.id} className="sheet-item">
              <Row title={j.title} note={j.place} date={j.period} />
              <ul>
                {j.points
                  .filter((p) => !p.includes('certificate available'))
                  .map((p) => (
                    <li key={p}>{p}</li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2>Leadership</h2>
        <div>
          <Row title={leadership.title} note={leadership.place} date={leadership.period} />
          <p>
            Member from November 2024.{' '}
            {leadership.groups
              .flatMap((g) => g.points)
              .join(' ')}
          </p>
        </div>
      </section>
      <section>
        <h2>Projects</h2>
        <div>
          {projects.map((p) => (
            <p key={p.slug} className="sheet-item">
              <strong>{p.name}.</strong> {p.summary} <em>{p.tech.join(', ')}.</em>
            </p>
          ))}
        </div>
      </section>
      <section>
        <h2>Skills</h2>
        <div>
          {skills.map((s) => (
            <p key={s.group}>
              <strong>{s.group}:</strong> {s.items.join(', ')}
            </p>
          ))}
        </div>
      </section>
      <section>
        <h2>Certifications</h2>
        <div>
          {certifications.map((c) => (
            <p key={c.name}>
              {c.name}
              {c.code && ` (${c.code})`}, {c.issuer}
            </p>
          ))}
        </div>
      </section>
      <section>
        <h2>Interests</h2>
        <p>{research.interests.map((i) => i.name).join(', ')}</p>
      </section>
    </article>
  )
}

function Row({ title, note, date }: { title: string; note?: string; date: string }) {
  return (
    <p className="sheet-row">
      <span>
        <strong>{title}</strong>
        {note && <>, {note}</>}
      </span>
      <span>{date}</span>
    </p>
  )
}

export function Resume() {
  return (
    <div className="bg-wall px-3 py-5 @2xl:px-8">
      <div className="mx-auto mb-4 flex max-w-[820px] items-center justify-between gap-4">
        <p className="text-sm text-mute">{profile.resumeFile}</p>
        <a className="btn" href={profile.resumeFile} download={profile.resumeFile}>
          <Download size={18} aria-hidden="true" />
          Download PDF
        </a>
      </div>
      <div className="mx-auto max-w-[820px] border border-line bg-white">
        <ResumeSheet />
      </div>
    </div>
  )
}
