import { useState, type ReactNode } from 'react'
import { Check, ChevronRight, Copy, Download, ExternalLink, Folder, Mail } from 'lucide-react'
import { FolderArt, GithubMark, LinkedinMark } from '../components/icons'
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
import { useGo } from '../lib/windows'
import { About } from './About'
import { Resume } from './Resume'

export function Page({ route }: { route: string }) {
  const [root, slug] = route.split('/')
  switch (root) {
    case 'about':
      return <About />
    case 'resume':
      return <Resume />
    case 'education':
      return <Education />
    case 'experience':
      return <Experience />
    case 'projects':
      return slug ? <ProjectPage slug={slug} /> : <Projects />
    case 'leadership':
      return <Leadership />
    case 'skills':
      return <Skills />
    case 'certifications':
      return <Certifications />
    case 'research':
      return <Research />
    case 'achievements':
      return <Achievements />
    default:
      return <Contact />
  }
}

/* Shared building blocks */

function Sheet({ title, lead, children }: { title: string; lead?: string; children: ReactNode }) {
  return (
    <div className="px-5 pt-7 pb-12 @xl:px-9 @xl:pt-9">
      <h1 className="page-title">{title}</h1>
      {lead && <p className="mt-3 max-w-[60ch] text-lg leading-relaxed text-mute">{lead}</p>}
      <div className="mt-8">{children}</div>
    </div>
  )
}

/** Swiss two-column row: a narrow label on the left, the substance on the right. */
function Band({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <section className="grid gap-x-8 gap-y-2 border-t border-line py-6 @xl:grid-cols-[9.5rem_1fr]">
      <div className="text-sm leading-relaxed text-mute">{label}</div>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

function Points({ items }: { items: string[] }) {
  return (
    <ul className="points">
      {items.map((p) => (
        <li key={p}>{p}</li>
      ))}
    </ul>
  )
}

function GoLink({ to, children }: { to: string; children: ReactNode }) {
  const go = useGo()
  return (
    <button className="go-link" onClick={() => go(to)}>
      {children}
      <ChevronRight size={16} aria-hidden="true" />
    </button>
  )
}

/* Folders */

function Education() {
  return (
    <Sheet title="Education">
      <Band label={degree.period}>
        <h2 className="item-title">{degree.title}</h2>
        <p className="mt-1">{degree.school}</p>
        <dl className="facts mt-5">
          <dt>Status</dt>
          <dd>{degree.status}</dd>
          <dt>CGPA</dt>
          <dd>{degree.cgpa}</dd>
          <dt>Coursework</dt>
          <dd>{degree.coursework.join(', ')}</dd>
        </dl>
      </Band>
      {schooling.map((s) => (
        <Band key={s.level} label={s.date}>
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="item-title">{s.level}</h2>
            <p className="text-xl font-semibold tabular-nums">{s.score}</p>
          </div>
          <p className="mt-1">
            {s.school} ({s.board})
          </p>
        </Band>
      ))}
    </Sheet>
  )
}

function Experience() {
  return (
    <Sheet title="Experience">
      {experience.map((j) => (
        <Band key={j.id} label={j.period}>
          <h2 className="item-title">{j.title}</h2>
          <p className="mt-1 text-mute">{j.place}</p>
          <p className="mt-4 max-w-[62ch] leading-relaxed">{j.intro}</p>
          <Points items={j.points} />
          {j.id === 'mvil' && <GoLink to="projects/radio-anomaly-detection">Open the radio imaging project</GoLink>}
        </Band>
      ))}
    </Sheet>
  )
}

function Projects() {
  const go = useGo()
  return (
    <Sheet title="Projects" lead="Each folder is one project. Open it to see what it does and how it was made.">
      <ul className="grid gap-x-4 gap-y-3 @md:grid-cols-2 @3xl:grid-cols-3">
        {projects.map((p) => (
          <li key={p.slug}>
            <button className="project-folder" onClick={() => go(`projects/${p.slug}`)}>
              <FolderArt icon={Folder} size={64} />
              <span className="mt-3 block font-semibold">{p.short}</span>
              <span className="mt-1 block text-sm text-mute">{p.field}</span>
            </button>
          </li>
        ))}
      </ul>
    </Sheet>
  )
}

function ProjectPage({ slug }: { slug: string }) {
  const i = projects.findIndex((x) => x.slug === slug)
  const p = projects[i]
  const next = projects[(i + 1) % projects.length]
  return (
    <Sheet title={p.name} lead={p.summary}>
      <Band label="What I did">
        <div className="-mt-4">
          <Points items={p.how} />
        </div>
      </Band>
      <Band label="Built with">
        <p className="font-medium">{p.tech.join(', ')}</p>
      </Band>
      <Band label="Field">
        <p>{p.field}</p>
      </Band>
      <Band label="Next project">
        <div className="-mt-5">
          <GoLink to={`projects/${next.slug}`}>{next.short}</GoLink>
        </div>
      </Band>
    </Sheet>
  )
}

function Leadership() {
  return (
    <Sheet title={leadership.title} lead={`${leadership.place}, ${leadership.period}`}>
      <p className="mb-8 max-w-[62ch] leading-relaxed">{leadership.intro}</p>
      {leadership.groups.map((g) => (
        <Band key={g.name} label={g.name}>
          <div className="-mt-4">
            <Points items={g.points} />
          </div>
        </Band>
      ))}
      <Band label="Hackathons">
        <p>Participated in multiple hackathons involving real-time AI and system problem-solving.</p>
      </Band>
    </Sheet>
  )
}

function Skills() {
  return (
    <Sheet title="Technical Skills">
      {skills.map((s) => (
        <Band key={s.group} label={s.group}>
          <ul className="flex flex-wrap gap-x-6 gap-y-1.5 text-lg font-medium">
            {s.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </Band>
      ))}
    </Sheet>
  )
}

function Certifications() {
  return (
    <Sheet title="Certifications" lead="Completed courses.">
      {certifications.map((c) => (
        <Band key={c.name} label={c.issuer}>
          <h2 className="item-title">{c.name}</h2>
          {c.code && <p className="mt-1 text-mute">Course {c.code}</p>}
        </Band>
      ))}
    </Sheet>
  )
}

function Research() {
  return (
    <Sheet title="Research" lead={research.intro}>
      <Band label="Interests">
        <dl className="space-y-4">
          {research.interests.map((i) => (
            <div key={i.name}>
              <dt className="item-title">{i.name}</dt>
              <dd className="mt-0.5 text-mute">{i.note}</dd>
            </div>
          ))}
        </dl>
      </Band>
      <Band label="Laboratory">
        <h2 className="item-title">Machine Vision Intelligence Lab</h2>
        <p className="mt-1 text-mute">{experience.find((j) => j.id === 'mvil')!.period}, ANRF–SERB TARE Scheme</p>
        <p className="mt-3 max-w-[62ch] leading-relaxed">
          Unsupervised anomaly detection in radio imaging. An autoencoder learns to rebuild ordinary images; when it
          rebuilds one badly, that image deserves a closer look.
        </p>
        <GoLink to="experience">See the internship</GoLink>
      </Band>
      <Band label="Written work">
        <p className="max-w-[62ch] leading-relaxed">
          Two reports from a summer internship at State Bank of India: a comparison of SBI ATMs with other banks, and a study of
          financial cyber crime and how to protect against it.
        </p>
      </Band>
    </Sheet>
  )
}

function Achievements() {
  const go = useGo()
  return (
    <Sheet title="Achievements">
      <ul>
        {achievements.map((a) => (
          <li key={a.title} className="border-t border-line">
            <button className="achievement" onClick={() => go(a.to)}>
              <span className="min-w-0 flex-1">
                <span className="item-title block">{a.title}</span>
                <span className="mt-1 block text-mute">{a.text}</span>
              </span>
              <ChevronRight size={20} className="shrink-0 text-mute" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </Sheet>
  )
}

function Contact() {
  const [copied, setCopied] = useState<'idle' | 'done' | 'failed'>('idle')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied('done')
    } catch {
      setCopied('failed')
    }
    setTimeout(() => setCopied('idle'), 2500)
  }
  return (
    <Sheet title="Contact" lead="Email is the best way to reach me.">
      <p className="text-xl font-semibold break-all @xl:text-2xl">{profile.email}</p>
      <div className="mt-5 mb-9 flex flex-wrap gap-3">
        <a className="btn" href={`mailto:${profile.email}`}>
          <Mail size={18} aria-hidden="true" />
          Write an email
        </a>
        <button className="btn btn-line" onClick={copy}>
          {copied === 'done' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
          <span aria-live="polite">
            {copied === 'done' ? 'Address copied' : copied === 'failed' ? 'Select the address to copy it' : 'Copy address'}
          </span>
        </button>
      </div>
      <a className="contact-row" href={profile.linkedin} target="_blank" rel="noreferrer">
        <LinkedinMark />
        <span className="flex-1">LinkedIn</span>
        <ExternalLink size={18} className="text-mute" aria-label="Opens in a new tab" />
      </a>
      {profile.github && (
        <a className="contact-row" href={profile.github} target="_blank" rel="noreferrer">
          <GithubMark />
          <span className="flex-1">GitHub</span>
          <ExternalLink size={18} className="text-mute" aria-label="Opens in a new tab" />
        </a>
      )}
      <a className="contact-row border-b" href={profile.resumeFile} download={profile.resumeFile}>
        <Download size={20} strokeWidth={1.8} aria-hidden="true" />
        <span className="flex-1">Download my resume (PDF)</span>
      </a>
    </Sheet>
  )
}
