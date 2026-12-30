import { useState } from 'react'
import { projects } from '../data.js'
import Heading from './Heading.jsx'
import Icon from './Icon.jsx'

const areas = ['All', ...new Set(projects.map((p) => p.area))]
const FIRST = 4 // cards shown before "More projects" is pressed

export default function Projects() {
  const [area, setArea] = useState('All')
  const [all, setAll] = useState(false)
  const matches = projects.filter((p) => area === 'All' || p.area === area)
  const shown = area === 'All' && !all ? matches.slice(0, FIRST) : matches

  return (
    <section id="projects" className="soft">
      <div className="wrap">
        <Heading title="Projects">AI, testing, DevOps and web work</Heading>
        <div className="filter" role="group" aria-label="Filter projects">
          {areas.map((a) => (
            <button key={a} aria-pressed={a === area} onClick={() => setArea(a)}>{a}</button>
          ))}
        </div>
        <div className="projects">
          {shown.map((p) => (
            <article key={p.title} className="card">
              <span className="badge">{p.featured ? `Featured ${p.area} project` : p.area}</span>
              <h3>{p.title}</h3>
              <p className="sub">{p.subtitle}</p>
              <p>{p.text}</p>
              <details>
                <summary>How it works <Icon name="chevron" size={18} /></summary>
                <ul className="points">{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
              </details>
              <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
              {p.link && (
                <a className="repo" href={p.link} target="_blank" rel="noreferrer"><Icon name="github" size={20} />GitHub</a>
              )}
            </article>
          ))}
        </div>
        {area === 'All' && (
          <button className={`btn more ${all ? 'up' : ''}`} onClick={() => setAll(!all)} aria-expanded={all}>
            {all ? 'Show fewer projects' : `More projects (${projects.length - FIRST})`}<Icon name="chevron" size={18} />
          </button>
        )}
      </div>
    </section>
  )
}
