import { useState, type MouseEvent, type ReactNode } from 'react'
import Hero from './Hero'
import ContactForm from './Contact'
import { useActiveSection, useReveal } from './hooks'
import { education, experience, profile, projects, skills, stats } from './data'

const YEAR = new Date().getFullYear()

const NAV = [
  ['home', 'Home'],
  ['about', 'About'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
] as const

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  const ref = useReveal<HTMLElement>()
  return (
    <section id={id} ref={ref} className="section reveal">
      <h2 className="section-title"><span>{title}</span></h2>
      {children}
    </section>
  )
}

/** Card that tilts toward the cursor. */
function Tilt({ children, className = '' }: { children: ReactNode; className?: string }) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.style.setProperty('--ry', `${(px - 0.5) * 10}deg`)
    el.style.setProperty('--rx', `${(0.5 - py) * 10}deg`)
    el.style.setProperty('--mx', `${px * 100}%`)
    el.style.setProperty('--my', `${py * 100}%`)
  }
  const onLeave = (e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty('--ry', '0deg')
    e.currentTarget.style.setProperty('--rx', '0deg')
  }
  return (
    <div className={`tilt ${className}`} onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </div>
  )
}

export default function App() {
  const active = useActiveSection(NAV.map(([id]) => id))
  const [skillTab, setSkillTab] = useState(Object.keys(skills)[0])
  const [openJob, setOpenJob] = useState(0)
  const [menu, setMenu] = useState(false)

  return (
    <>
      <nav className="nav">
        <a href="#home" className="brand">NIRANJAN AMBEKAR</a>
        <button className="burger" aria-label="Menu" onClick={() => setMenu((m) => !m)}>
          {menu ? '✕' : '☰'}
        </button>
        <ul className={menu ? 'open' : ''}>
          {NAV.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={active === id ? 'active' : ''}
                onClick={() => setMenu(false)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Hero />

      <main>
        <Section id="about" title="About me">
          <div className="about">
            <div className="photo-wrap">
              <img src="/photo.jpg" alt="Niranjan Ambekar" className="photo" />
            </div>
            <div>
              <p className="lead">
                Hi, I'm <strong>Niranjan</strong>, a software engineer who builds{' '}
                <em>full-stack and GenAI applications</em>.
              </p>
              <p>{profile.summary}</p>
              <div className="links">
                <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
                <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
                <a className="btn" href={`mailto:${profile.email}`}>Email me</a>
                <a className="btn primary" href="/resume.pdf" download="Niranjan_Ambekar_Resume.pdf">Download résumé ↓</a>
              </div>
            </div>
          </div>
          <div className="stats">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <div className="timeline">
            {experience.map((job, i) => (
              <div key={job.company} className={`job ${openJob === i ? 'open' : ''}`}>
                <button className="job-head" onClick={() => setOpenJob(openJob === i ? -1 : i)} aria-expanded={openJob === i}>
                  <span className="dot" />
                  <span className="job-main">
                    <span className="job-title">{job.title}</span>
                    <span className="job-company">{job.company}</span>
                  </span>
                  <span className="job-dates">{job.dates}</span>
                  <span className="chev">{openJob === i ? '−' : '+'}</span>
                </button>
                <div className="job-body">
                  <div>
                    <p className="job-blurb">{job.blurb}</p>
                    <ul>
                      {job.points.map((p) => <li key={p}>{p}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h3 className="sub">Education</h3>
          <div className="edu">
            {education.map((e) => (
              <div className="edu-card" key={e.school}>
                <div className="edu-dates">{e.dates} · {e.place}</div>
                <h4>{e.degree}</h4>
                <div className="edu-school">{e.school}</div>
                <p>{e.detail}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid">
            {projects.map((p) => (
              <Tilt key={p.title} className="project">
                <div className="project-metric">{p.metric}</div>
                <div className="project-metric-label">{p.metricLabel}</div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <div className="tags">
                  {p.tags.map((t) => <span key={t}>{t}</span>)}
                </div>
              </Tilt>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <div className="tabs" role="tablist">
            {Object.keys(skills).map((k) => (
              <button
                key={k}
                role="tab"
                aria-selected={skillTab === k}
                className={skillTab === k ? 'on' : ''}
                onClick={() => setSkillTab(k)}
              >
                {k}
              </button>
            ))}
          </div>
          <div className="chips" key={skillTab}>
            {skills[skillTab].map((s, i) => (
              <span key={s} style={{ animationDelay: `${i * 30}ms` }}>{s}</span>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Get in touch">
          <div className="contact">
            <div className="contact-info">
              <p className="lead">Have a project, an opportunity, or just want to say hi?</p>
              <p>
                Fill out the form and your message lands straight in my inbox. You can also reach me here:
              </p>
              <ul>
                <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
                <li><a href={profile.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/nick25</a></li>
                <li><a href={profile.github} target="_blank" rel="noreferrer">github.com/nma43</a></li>
              </ul>
            </div>
            <ContactForm />
          </div>
        </Section>
      </main>

      <footer className="footer">
        © {YEAR} Niranjan Ambekar · Built with React + TypeScript
      </footer>
    </>
  )
}
