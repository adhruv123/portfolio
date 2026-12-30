import { about } from '../data.js'
import Heading from './Heading.jsx'
import Icon from './Icon.jsx'

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <Heading title="About me">Who I am and what I work on</Heading>
        <p className="bio">{about.text}</p>
        <ul className="tags topics">{about.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        <ul className="numbers">
          {about.numbers.map((n) => <li key={n.label} className="card"><strong>{n.value}</strong>{n.label}</li>)}
        </ul>
        <div className="focus">
          {about.focus.map((f, i) => (
            <article key={f.title} className={`card c${i}`}>
              <span className="tile"><Icon name={f.icon} size={27} /></span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              <ul className="tags">{f.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
