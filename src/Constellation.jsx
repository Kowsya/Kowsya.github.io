import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { projects, pos, edges } from './data.js'

// Projects drawn as stars. Hover or focus a star and it glows, along with the lines to related projects.
export default function Constellation() {
  const [on, setOn] = useState(null)
  const go = useNavigate()
  const lit = (a, b) => on !== null && (a === on || b === on)
  return (
    <svg viewBox="0 0 560 460" className="const" role="group" aria-label="Project constellation">
      <defs>
        <filter id="glow" x="-150%" y="-150%" width="400%" height="400%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {edges.map(([a, b], i) => (
        <line key={i} x1={pos[a][0]} y1={pos[a][1]} x2={pos[b][0]} y2={pos[b][1]}
          className={'edge' + (lit(a, b) ? ' lit' : on !== null ? ' dim' : '')} />
      ))}
      {projects.map((p, i) => {
        const [x, y] = pos[i]
        const active = on === i
        const linked = on !== null && edges.some(([a, b]) => (a === on && b === i) || (b === on && a === i))
        return (
          <g key={p.slug} className={`star c-${p.c}` + (active ? ' on' : linked ? ' linked' : on !== null ? ' dim' : '')}
            tabIndex={0} role="link" aria-label={p.name}
            onMouseEnter={() => setOn(i)} onMouseLeave={() => setOn(null)}
            onFocus={() => setOn(i)} onBlur={() => setOn(null)}
            onClick={() => go('/projects/' + p.slug)} onKeyDown={e => e.key === 'Enter' && go('/projects/' + p.slug)}>
            <circle cx={x} cy={y} r="26" fill="transparent" />
            <circle cx={x} cy={y} r={active ? 17 : 11} className="halo" />
            <circle cx={x} cy={y} r={active ? 7 : 5} className="core" filter={active || linked ? 'url(#glow)' : undefined} />
            <text x={x + 14} y={y + 5} className="label">{p.name}</text>
            {active && <text x={x + 14} y={y + 22} className="sublabel">{p.subject}</text>}
          </g>
        )
      })}
    </svg>
  )
}
