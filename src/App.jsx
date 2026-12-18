import { Component, useEffect } from 'react'
import { NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { Home, Projects, Project, About, Contact } from './pages.jsx'

// If a page ever fails to render, show a message instead of a blank screen, and recover on the next click.
class Guard extends Component {
  state = { err: null, key: this.props.k }
  static getDerivedStateFromError(err) { return { err } }
  static getDerivedStateFromProps(p, s) { return p.k !== s.key ? { err: null, key: p.k } : null }
  componentDidCatch(err) { console.error('Page error:', err) }
  render() {
    if (!this.state.err) return this.props.children
    return <section className="wrap page"><h1 className="h1 sm">Something went wrong</h1><p className="lead">Try another page from the menu, or reload.</p><pre className="err">{String(this.state.err.message || this.state.err)}</pre></section>
  }
}

function Glow() {
  // soft light that follows the pointer (off on touch screens and for reduced motion)
  useEffect(() => {
    if (matchMedia('(pointer:coarse), (prefers-reduced-motion: reduce)').matches) return
    const move = e => { document.documentElement.style.setProperty('--gx', e.clientX + 'px'); document.documentElement.style.setProperty('--gy', e.clientY + 'px') }
    addEventListener('pointermove', move)
    return () => removeEventListener('pointermove', move)
  }, [])
  return <div className="cursor-glow" aria-hidden="true" />
}

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }) }, [pathname])
  return (
    <>
      <Glow />
      <header className="nav">
        <NavLink to="/" className="brand">kowsya<i>.</i></NavLink>
        <nav>
          {[['/', 'Home'], ['/projects', 'Projects'], ['/about', 'About'], ['/contact', 'Contact']].map(([to, t]) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => (isActive || (to === '/projects' && pathname.startsWith('/projects')) ? 'active' : '')}>{t}</NavLink>
          ))}
        </nav>
      </header>
      <main key={pathname}>
        <Guard k={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<Project />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
        </Guard>
      </main>
      <footer className="foot">© 2026 Kowsya Mutkundu. Built in Goa.</footer>
    </>
  )
}
