import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Cover from './Covers.jsx'
import { projects, pos, edges } from './data.js'

// background stars (fixed pseudo-random positions so they never jump around)
const sky = (() => { let s = 7; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280
  return [...Array(46)].map(() => [-40 + r() * 640, -30 + r() * 520, 0.6 + r() * 1.4, r() * 4]) })()

// Projects drawn as stars. Hover or focus a star: it glows, related lines light up and a preview card opens.
export default function Constellation() {
  const [on, setOn] = useState(null)
  const go = useNavigate()
  const lit = (a, b) => on !== null && (a === on || b === on)
  const p = on !== null ? projects[on] : null
  return (
    <div className="const-box">
      <svg viewBox="0 0 560 460" className="const" role="group" aria-label="Project constellation">
        <defs>
          <filter id="glow" x="-150%" y="-150%" width="400%" height="400%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        {sky.map(([x, y, r, d], i) => <circle key={i} cx={x} cy={y} r={r} className="tw" style={{ animationDelay: d + 's' }} />)}
        <line className="shoot" x1="0" y1="0" x2="-64" y2="-20" />
        {edges.map(([a, b], i) => (
          <line key={i} x1={pos[a][0]} y1={pos[a][1]} x2={pos[b][0]} y2={pos[b][1]}
            className={'edge' + (lit(a, b) ? ' lit' : on !== null ? ' dim' : '')} />
        ))}
        {projects.map((q, i) => {
          const [x, y] = pos[i]
          const active = on === i
          const linked = on !== null && edges.some(([a, b]) => (a === on && b === i) || (b === on && a === i))
          return (
            <g key={q.slug} className={`star c-${q.c}` + (active ? ' on' : linked ? ' linked' : on !== null ? ' dim' : '')}
              tabIndex={0} role="link" aria-label={q.name}
              onMouseEnter={() => setOn(i)} onMouseLeave={() => setOn(null)}
              onFocus={() => setOn(i)} onBlur={() => setOn(null)}
              onClick={() => go('/projects/' + q.slug)} onKeyDown={e => e.key === 'Enter' && go('/projects/' + q.slug)}>
              <circle cx={x} cy={y} r="26" fill="transparent" />
              <circle cx={x} cy={y} r={active ? 18 : 11} className="halo" />
              <circle cx={x} cy={y} r={active ? 7 : 5} className="core" filter={active || linked ? 'url(#glow)' : undefined} />
              <text x={x + 14} y={y + 5} className="label">{q.name}</text>
            </g>
          )
        })}
      </svg>
      {p && (() => { const [x, y] = pos[on], right = x > 330
        return (
          <div className={`tip c-${p.c}`} style={{ left: (x / 560) * 100 + '%', top: (y / 460) * 100 + '%', transform: right ? 'translate(calc(-100% - 22px),-50%)' : 'translate(22px,-50%)' }}>
            <Cover type={p.cover} />
            <div><b>{p.name}</b><span>{p.subject}</span></div>
          </div>) })()}
    </div>
  )
}
