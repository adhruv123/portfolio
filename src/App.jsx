import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Particles from './components/Particles.jsx'
import Projects from './components/Projects.jsx'
import { Skills, Experience, Education, Contact } from './components/Sections.jsx'

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Particles />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Education />
      </main>
      <Contact />
    </>
  )
}
