// One illustrated cover per project, drawn in SVG. Colour comes from the --c CSS variable.
const bgGrid = (
  <g stroke="currentColor" strokeOpacity=".07">
    {[...Array(9)].map((_, i) => <path key={'v' + i} d={`M${i * 50} 0V220`} />)}
    {[...Array(5)].map((_, i) => <path key={'h' + i} d={`M0 ${i * 50}H400`} />)}
  </g>
)
const ring = (n, r, cx = 200, cy = 110) => [...Array(n)].map((_, i) => {
  const a = (i / n) * Math.PI * 2 - Math.PI / 2
  return [cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.78]
})

const art = {
  agents: () => { const s = ring(6, 85); return (<>
    {s.map(([x, y], i) => <path key={i} d={`M200 110L${x} ${y}`} className="dash" />)}
    <circle cx="200" cy="110" r="20" fill="currentColor" className="pulse" />
    {s.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="9" fill="none" strokeWidth="2.5" className="pulse" style={{ animationDelay: i * 0.3 + 's' }} />)}
  </>) },
  brain: () => (<>
    <ellipse cx="200" cy="110" rx="68" ry="80" fill="none" strokeWidth="2.5" />
    <path d="M200 32V188M150 80C175 90 175 130 150 140M250 80C225 90 225 130 250 140M170 55C190 70 210 70 230 55M170 165C190 150 210 150 230 165" fill="none" strokeWidth="2" strokeOpacity=".7" />
    <rect x="120" y="30" width="160" height="4" rx="2" fill="currentColor" className="scan" />
  </>),
  shield: () => (<>
    <path d="M200 30L272 58V116C272 158 236 184 200 196C164 184 128 158 128 116V58Z" fill="none" strokeWidth="3" />
    <path d="M168 110L192 134L234 86" fill="none" strokeWidth="5" strokeLinecap="round" />
    {[60, 95, 130].map((y, i) => <circle key={i} cy={y} r="5" fill="currentColor" className="packet" style={{ animationDelay: i * 0.5 + 's' }} />)}
  </>),
  campus: () => (<>
    {[[90, 160], [310, 170], [90, 60]].map(([x, y], i) => <g key={i}><path d={`M${x} ${y}L200 100`} className="dash" /><circle cx={x} cy={y} r="11" fill="none" strokeWidth="2.5" className="pulse" style={{ animationDelay: i * 0.4 + 's' }} /></g>)}
    <path d="M200 60C178 60 166 76 166 94C166 120 200 156 200 156C200 156 234 120 234 94C234 76 222 60 200 60Z" fill="none" strokeWidth="3" />
    <circle cx="200" cy="94" r="10" fill="currentColor" className="pulse" />
  </>),
  chat: () => (<>
    <rect x="70" y="45" width="170" height="62" rx="14" fill="none" strokeWidth="2.5" />
    <path d="M92 68H200M92 86H160" strokeWidth="3" strokeLinecap="round" strokeOpacity=".7" />
    <rect x="160" y="120" width="170" height="62" rx="14" fill="none" strokeWidth="2.5" />
    <path d="M250 142V162M240 152H260" strokeWidth="4" strokeLinecap="round" className="pulse" />
    <path d="M282 142H312M282 158H300" strokeWidth="3" strokeLinecap="round" strokeOpacity=".7" />
  </>),
  route: () => (<>
    <path d="M50 170C110 170 100 70 170 90S270 160 340 60" fill="none" strokeWidth="3" className="dash" />
    {[[50, 170], [170, 90], [250, 140]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="8" fill="currentColor" className="pulse" style={{ animationDelay: i * 0.4 + 's' }} />)}
    <path d="M340 60C320 40 345 22 366 30C372 52 358 66 340 60Z" fill="currentColor" fillOpacity=".25" strokeWidth="2.5" />
  </>),
  lattice: () => (<>
    {[...Array(6)].map((_, x) => [...Array(4)].map((_, y) => <circle key={x + '-' + y} cx={90 + x * 44} cy={46 + y * 44} r="3" fill="currentColor" fillOpacity=".35" />))}
    <path d="M90 46H178V90H222V134H266V178H310" fill="none" strokeWidth="3.5" strokeLinejoin="round" className="dash" />
    {[[90, 46], [178, 46], [178, 90], [222, 90], [222, 134], [266, 134], [266, 178], [310, 178]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="7" fill={i % 2 ? 'none' : 'currentColor'} strokeWidth="2.5" className="pulse" style={{ animationDelay: i * 0.2 + 's' }} />)}
  </>),
  helix: () => (<>
    {[...Array(14)].map((_, i) => { const x = 40 + i * 25, a = Math.sin(i * 0.7) * 48, b = -a
      return <g key={i}><path d={`M${x} ${110 + a}V${110 + b}`} strokeOpacity=".4" strokeWidth="2" /><circle cx={x} cy={110 + a} r="5.5" fill="currentColor" className="pulse" style={{ animationDelay: i * 0.12 + 's' }} /><circle cx={x} cy={110 + b} r="5.5" fill="none" strokeWidth="2.5" /></g> })}
  </>),
  plate: () => (<>
    <circle cx="140" cy="110" r="62" fill="none" strokeWidth="3" /><circle cx="140" cy="110" r="42" fill="none" strokeWidth="2" strokeOpacity=".5" />
    {[['Healthy', 120, 0], ['Moderate', 85, 0.3], ['Unhealthy', 50, 0.6]].map(([t, w, d], i) => <g key={t}><rect x="240" y={70 + i * 32} width={w * 1.2} height="14" rx="7" fill="currentColor" fillOpacity={1 - i * 0.28} className="grow" style={{ animationDelay: d + 's' }} /></g>)}
  </>),
  breath: () => (<>
    {[26, 52, 80].map((r, i) => <circle key={r} cx="200" cy="110" r={r} fill="none" strokeWidth="2.5" strokeOpacity={1 - i * 0.25} className="breathe" style={{ animationDelay: i * 0.5 + 's' }} />)}
    <circle cx="200" cy="110" r="8" fill="currentColor" />
  </>),
}

export default function Cover({ type }) {
  const Art = art[type]
  return (
    <svg viewBox="0 0 400 220" className="cover" role="img" aria-label={`${type} illustration`}>
      {bgGrid}
      <g stroke="currentColor" fill="none" strokeLinecap="round">{Art && <Art />}</g>
    </svg>
  )
}
