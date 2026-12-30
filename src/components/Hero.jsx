import { profile, terminal } from '../data.js'
import photo from '../photo.jpg'
import Icon from './Icon.jsx'

function Terminal() {
  return (
    <div className="terminal">
      <div className="bar"><i /><i /><i /><span>dhruv@berlin: ~</span></div>
      <div className="lines">
        {terminal.map((block) => (
          <div key={block.command}>
            <p className="command"><b aria-hidden="true">$</b>{block.command}</p>
            {block.output.map((o) => <p key={o.text} className={`out-${o.type}`}>{o.text}</p>)}
          </div>
        ))}
        <p className="command" aria-hidden="true"><b>$</b><u /></p>
      </div>
    </div>
  )
}

export default function Hero() {
  const [first, last] = profile.name.split(' ')
  return (
    <section className="hero" id="home">
      <div className="wrap">
        <div>
          <div className="me">
            <img src={photo} width="124" height="124" alt={`Portrait of ${profile.name}`} />
            <p className="status">{profile.status}</p>
          </div>
          <h1>{first} <span>{last}</span></h1>
          <p className="role"><b>{profile.role[0]}</b>{profile.role[1]}</p>
          <p className="intro">{profile.intro}</p>
          <div className="actions">
            <a className="btn main" href="#projects">View projects <Icon name="arrow" size={18} /></a>
            {import.meta.env.MODE !== 'artifact' && (
              <a className="btn" href={profile.resume} download>Download CV <Icon name="down" size={18} /></a>
            )}
          </div>
          <div className="social">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" size={23} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" size={23} /></a>
            <a href="#contact" aria-label="Email"><Icon name="mail" size={23} /></a>
          </div>
        </div>
        <Terminal />
      </div>
      <a className="scroll" href="#about">Scroll<Icon name="arrow" size={20} /></a>
    </section>
  )
}
