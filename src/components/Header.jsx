import { useEffect, useState } from 'react'
import { profile } from '../data.js'
import Icon from './Icon.jsx'

const links = ['About', 'Projects', 'Skills', 'Experience', 'Education', 'Contact']

function useTheme() {
  const root = document.documentElement
  const [theme, setTheme] = useState(root.dataset.theme || 'light')

  // Follow the attribute, so the button is right even if something else changes it.
  useEffect(() => {
    const watcher = new MutationObserver(() => setTheme(root.dataset.theme || 'light'))
    watcher.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
    return () => watcher.disconnect()
  }, [root])

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    root.dataset.theme = next
    try { localStorage.setItem('theme', next) } catch { /* storage is blocked */ }
  }
  return [theme, toggle]
}

function useActiveSection() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const watcher = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-35% 0px -60% 0px' },
    )
    document.querySelectorAll('section[id], footer[id]').forEach((el) => watcher.observe(el))
    return () => watcher.disconnect()
  }, [])
  return active
}

export default function Header() {
  const [theme, toggle] = useTheme()
  const [open, setOpen] = useState(false)
  const active = useActiveSection()
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const check = () => setScrolled(scrollY > 20)
    check()
    addEventListener('scroll', check, { passive: true })
    return () => removeEventListener('scroll', check)
  }, [])

  return (
    <header className={`top ${scrolled || open ? 'scrolled' : ''}`} onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className="wrap">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <span>DA</span>{profile.name}
        </a>
        <nav id="menu" className={open ? 'open' : ''} aria-label="Main">
          {links.map((name) => {
            const id = name.toLowerCase()
            return (
              <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}
                onClick={() => setOpen(false)}>{name}</a>
            )
          })}
        </nav>
        <button className="icon" onClick={toggle}
          aria-label={theme === 'dark' ? 'Switch to day mode' : 'Switch to night mode'}>
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
        </button>
        <button className="icon burger" onClick={() => setOpen(!open)}
          aria-expanded={open} aria-controls="menu" aria-label="Menu">
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  )
}
