import type { ReactNode } from 'react'
import { degree, leadership, profile, projects, research, schooling } from '../data/content'
import { useGo } from '../lib/windows'

/** The encyclopedia-style page about Manmeet: article on one side, photo and facts on the other. */
function WikiLink({ to, children }: { to: string; children: ReactNode }) {
  const go = useGo()
  return (
    <a
      href={`#/${to}`}
      onClick={(e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return
        e.preventDefault()
        go(to)
      }}
    >
      {children}
    </a>
  )
}

const sections = [
  ['education', 'Education'],
  ['research', 'Research and experience'],
  ['leadership', 'Leadership'],
  ['projects', 'Projects'],
  ['direction', 'Interests and career direction'],
  ['links', 'External links'],
] as const

const jump = (id: string) =>
  document.getElementById(`wiki-${id}`)?.scrollIntoView({
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
  })

export function About() {
  return (
    <article className="wiki">
      <h1>{profile.name}</h1>
      <p className="wiki-sub">From Manmeet’s Desktop</p>

      <aside className="infobox" aria-label="Quick facts">
        <p className="infobox-title">{profile.name}</p>
        <img
          src={profile.photo}
          width={640}
          height={800}
          alt="Manmeet Singh on a city street at night, wearing a red turban, dark glasses and a black shirt"
        />
        <dl>
          <dt>Occupation</dt>
          <dd>Student, researcher</dd>
          <dt>Location</dt>
          <dd>{profile.location}</dd>
          <dt>Education</dt>
          <dd>
            <WikiLink to="education">B.Tech CSE (Cyber Security)</WikiLink>, {degree.period}
          </dd>
          <dt>University</dt>
          <dd>SRM Institute of Science and Technology</dd>
          <dt>Fields</dt>
          <dd>Cybersecurity, machine learning, computer vision</dd>
          <dt>Role</dt>
          <dd>
            <WikiLink to="leadership">Head of R&amp;D</WikiLink>, IEEE Student Branch
          </dd>
          <dt>Email</dt>
          <dd className="break-all">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </dd>
        </dl>
      </aside>

      <p>
        <strong>{profile.name}</strong> is a computer science student and student researcher based in{' '}
        {profile.location}. Singh is studying for a{' '}
        <WikiLink to="education">B.Tech in Computer Science Engineering (Cyber Security)</WikiLink> at SRM Institute of
        Science and Technology, and heads the{' '}
        <WikiLink to="leadership">Research &amp; Development domain</WikiLink> of the university’s IEEE Student Branch.
      </p>
      <p>
        Singh’s work sits between machine learning and security, with a particular interest in{' '}
        <WikiLink to="research">anomaly detection</WikiLink>: teaching a system what normal looks like so that it can
        point out what is not.
      </p>

      <nav className="toc" aria-labelledby="toc-title">
        <p id="toc-title">Contents</p>
        <ol>
          {sections.map(([id, name]) => (
            <li key={id}>
              <button onClick={() => jump(id)}>{name}</button>
            </li>
          ))}
        </ol>
      </nav>

      <h2 id="wiki-education">Education</h2>
      <p>
        Singh completed Class 10 at {schooling[1].school}, in {schooling[1].date}, and Class 12 at {schooling[0].school},
        in {schooling[0].date}, both under the CBSE board. The B.Tech at SRM began in 2024 and runs to 2028. Five
        semesters are complete, with the sixth beginning in December 2026. Coursework includes computer networks,
        cryptography, machine learning, operating systems, and data structures and algorithms.
      </p>

      <h2 id="wiki-research">Research and experience</h2>
      <p>
        From December 2025 to January 2026, Singh was a{' '}
        <WikiLink to="experience">research intern at the Machine Vision Intelligence Lab</WikiLink>, under the
        ANRF–SERB TARE Scheme. The research used autoencoders to find anomalies in radio images, with a focus on
        astronomical imaging.
      </p>
      <p>
        From June to August 2026, Singh was a{' '}
        <WikiLink to="experience">summer intern at State Bank of India</WikiLink> (SBI), at its Local Head Office in Patna. The
        work included running a survey and preparing two reports: a comparison of SBI ATMs with those of
        other banks, and a study of financial cyber crime and how to protect against it.
      </p>

      <h2 id="wiki-leadership">Leadership</h2>
      <p>
        Singh joined the R&amp;D domain of the {leadership.place.replace(', SRM University', '')} in November 2024 and
        became its Head in September 2025. The role covers leading student research teams in AI/ML and cybersecurity, running{' '}
        <WikiLink to="leadership">workshops and events</WikiLink>, conducting interviews and guiding student projects.
        Singh has also taken part in multiple hackathons.
      </p>

      <h2 id="wiki-projects">Projects</h2>
      <ul>
        {projects.map((p) => (
          <li key={p.slug}>
            <WikiLink to={`projects/${p.slug}`}>{p.name}</WikiLink>. {p.summary}
          </li>
        ))}
      </ul>

      <h2 id="wiki-direction">Interests and career direction</h2>
      <p>
        Singh’s research interests are {research.interests.slice(0, -1).map((i) => i.name.toLowerCase().replace('ai ', 'AI ')).join(', ')} and{' '}
        {research.interests.at(-1)!.name.toLowerCase()}. {profile.direction}
      </p>

      <h2 id="wiki-links">External links</h2>
      <ul>
        {profile.github && (
          <li>
            <a href={profile.github} target="_blank" rel="noreferrer">
              Manmeet Singh on GitHub
            </a>
          </li>
        )}
        <li>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            Manmeet Singh on LinkedIn
          </a>
        </li>
        <li>
          <WikiLink to="resume">Resume (PDF)</WikiLink>
        </li>
      </ul>
    </article>
  )
}
