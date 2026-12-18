import { useEffect } from 'react'
import { NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { Home, Projects, Project, About, Contact } from './pages.jsx'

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
  useEffect(() => window.scrollTo(0, 0), [pathname])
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
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<Project />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <footer className="foot">© 2026 Kowsya Mutkundu. Built in Goa.</footer>
    </>
  )
}
