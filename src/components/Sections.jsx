import { useState } from 'react'
import { education, experience, languages, profile, skills } from '../data.js'
import Heading from './Heading.jsx'
import Icon from './Icon.jsx'

export function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <Heading title="Skills">The tools I use to build, test and ship</Heading>
        <div className="skills">
          {skills.map((g, i) => (
            <div key={g.name} className={`card c${i}`}>
              <h3>{g.name}</h3>
              <ul className="tags">{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Experience() {
  return (
    <section id="experience" className="soft">
      <div className="wrap">
        <Heading title="Experience">Where I have worked and what I did there</Heading>
        <ol className="jobs">
          {experience.map((job) => (
            <li key={job.company}>
              <span className="tile solid"><Icon name="work" size={24} /></span>
              <article className="card">
                <div className="job">
                  <div>
                    <h3>{job.role}</h3>
                    <p className="org">{job.company}</p>
                    <p>{job.place}</p>
                  </div>
                  <p className="when">{job.dates}{job.badge && <span className="badge">{job.badge}</span>}</p>
                </div>
                <ul className="points">{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Education() {
  return (
    <section id="education">
      <div className="wrap">
        <Heading title="Education and languages">What I studied and what I speak</Heading>
        <div className="edu">
          {education.map((e) => (
            <article key={e.degree} className="card">
              <span className="tile solid"><Icon name="cap" size={27} /></span>
              <div>
                <h3>{e.degree}</h3>
                <p className="org">{e.school}</p>
                <p>{e.place}</p>
              </div>
              <p className="foot">{e.text}<b>{e.dates}</b></p>
            </article>
          ))}
          {languages.map((l) => (
            <article key={l.name} className="card">
              <span className="tile">{l.level}</span>
              <div><h3>{l.name}</h3><p>{l.note}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  const [copied, setCopied] = useState('')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied('Copied')
    } catch {
      setCopied('Please copy it by hand')
    }
    setTimeout(() => setCopied(''), 2500)
  }
  const name = (url) => url.split('/').filter(Boolean).pop()
  return (
    <footer id="contact" className="soft">
      <div className="wrap">
        <Heading title="Get in touch">Have a role or a project in mind? Email is the quickest way to reach me.</Heading>
        <ul className="card contact">
          <li>
            <span className="tile"><Icon name="mail" size={24} /></span>
            <div>Email<a href={`mailto:${profile.email}`}>{profile.email}</a></div>
            <button className="btn" onClick={copy}><span role="status">{copied || 'Copy email'}</span></button>
          </li>
          <li>
            <span className="tile"><Icon name="github" size={24} /></span>
            <div>GitHub<a href={profile.github} target="_blank" rel="noreferrer">{name(profile.github)}</a></div>
          </li>
          <li>
            <span className="tile"><Icon name="linkedin" size={24} /></span>
            <div>LinkedIn<a href={profile.linkedin} target="_blank" rel="noreferrer">{profile.name}</a></div>
          </li>
          <li>
            <span className="tile"><Icon name="pin" size={24} /></span>
            <div>Location<b>Berlin, Germany</b></div>
          </li>
        </ul>
        <div className="end"><span>{profile.name}, Berlin</span><a href="#home">Back to top</a></div>
      </div>
    </footer>
  )
}
