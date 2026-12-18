import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Cover from './Covers.jsx'
import Constellation from './Constellation.jsx'
import { projects, FILTERS, LINKEDIN, EMAIL, GITHUB } from './data.js'

// spotlight that follows the pointer inside a card
const spot = e => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', e.clientX - r.left + 'px')
  e.currentTarget.style.setProperty('--my', e.clientY - r.top + 'px')
}

function Card({ p }) {
  return (
    <Link to={'/projects/' + p.slug} className={`card c-${p.c}`} onMouseMove={spot}>
      <Cover type={p.cover} />
      <div className="card-body">
        <span className="sub">{p.subject}</span>
        <h3>{p.name}</h3>
        <p>{p.short}</p>
        <div className="tags">{p.tags.slice(0, 3).map(t => <span key={t}>{t}</span>)}</div>
      </div>
    </Link>
  )
}

export function Home() {
  return (
    <>
      <section className="hero wrap">
        <div>
          <span className="pill">AI / ML engineer, Goa</span>
          <h1>Kowsya<br />Mutkundu</h1>
          <p className="lead">I build agentic systems, language models and the pipelines that put them in front of real people.</p>
          <Link to="/projects" className="btn">View projects</Link>
        </div>
        <div className="const-wrap">
          <Constellation />
          <p className="hint">Hover a star to light up related projects. Click to open one.</p>
        </div>
      </section>
      <section className="wrap panels">
        <div className="panel c-v"><b>Research</b><span>Reinforcement learning, generative models, medical imaging</span></div>
        <div className="panel c-m"><b>Engineering</b><span>FastAPI, Docker, CI/CD, Google Cloud Run</span></div>
        <div className="panel c-g"><b>Languages</b><span>NLP and translation for Hindi and Konkani</span></div>
      </section>
      <section className="wrap">
        <h2>Recent builds</h2>
        <div className="grid3">{projects.slice(0, 3).map(p => <Card key={p.slug} p={p} />)}</div>
        <p className="more"><Link to="/projects">See all projects</Link></p>
      </section>
    </>
  )
}

export function Projects() {
  const [f, setF] = useState('all')
  const list = projects.filter(p => f === 'all' || p.cats.includes(f))
  return (
    <section className="wrap page">
      <h1 className="h1">Projects</h1>
      <p className="lead">Selected builds from my MSc, with live demos where they exist.</p>
      <div className="chips" role="group" aria-label="Filter projects">
        {FILTERS.map(([k, t]) => <button key={k} aria-pressed={f === k} onClick={() => setF(k)}>{t}</button>)}
      </div>
      <div className="grid2">{list.map(p => <Card key={p.slug} p={p} />)}</div>
      <p className="more">The full academic portfolio has 16 projects, including machine translation, NLP and clustering studies. <a href="https://github.com/Kowsya/academic-portfolio" target="_blank" rel="noreferrer">Browse it on GitHub</a>.</p>
    </section>
  )
}

export function Project() {
  const { slug } = useParams()
  const i = projects.findIndex(p => p.slug === slug)
  const p = projects[i]
  if (!p) return <section className="wrap page"><h1 className="h1">Project not found</h1><Link to="/projects">Back to projects</Link></section>
  const next = projects[(i + 1) % projects.length]
  return (
    <section className={`wrap page c-${p.c}`}>
      <Link to="/projects" className="back">Back to projects</Link>
      <div className="detail">
        <div className="detail-cover"><Cover type={p.cover} /></div>
        <div>
          <span className="sub">{p.subject}</span>
          <h1 className="h1 sm">{p.name}</h1>
          <p className="long">{p.long}</p>
          <div className="tags big">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
          <div className="actions">
            {p.links.map(([t, u, live]) => <a key={t} className={live ? 'btn' : 'btn ghost'} href={u} target="_blank" rel="noreferrer">{t}</a>)}
          </div>
        </div>
      </div>
      <p className="more">Next project: <Link to={'/projects/' + next.slug}>{next.name}</Link></p>
    </section>
  )
}

export function About() {
  return (
    <section className="wrap page about">
      <h1 className="h1">Models that leave<br />the notebook.</h1>
      <div className="two">
        <div>
          <p className="long">I&rsquo;m an AI/ML engineer from Goa, finishing an MSc in Artificial Intelligence at Goa University. I train models, test them properly, then ship them: containerised, deployed and usable by real people.</p>
          <p className="long">I also work on Hindi and Konkani, languages that most AI tools still handle poorly, and I bring a designer&rsquo;s eye from my creative side to how a project looks and feels.</p>
          <div className="edu">
            <div><b className="c-v">2025 to 2027</b><span>MSc Artificial Intelligence, Goa University</span></div>
            <div><b className="c-m">2022 to 2025</b><span>Bachelor of Computer Application, Don Bosco College, Goa. CGPA 9.46</span></div>
          </div>
        </div>
        <dl className="skills">
          {[['AI and ML', 'Machine learning, deep learning, reinforcement learning, generative models, computer vision'],
            ['Language and agents', 'Transformers, fine-tuning (SFT, DPO, QLoRA), RAG, LangGraph, machine translation'],
            ['MLOps and cloud', 'FastAPI, Docker, CI/CD, Google Cloud Run, Render'],
            ['Web and design', 'React, Vite, Tailwind CSS, PHP, MySQL, graphic design']].map(([k, v], i) => (
            <div key={k} className={'panel c-' + 'vmgp'[i]}><b>{k}</b><span>{v}</span></div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section className="wrap page">
      <h1 className="h1 wide">Let&rsquo;s talk about what you&rsquo;re building.</h1>
      <p className="lead">Open to AI and ML roles, research collaborations and interesting projects.</p>
      <div className="rows">
        <a href={'mailto:' + EMAIL}><span>Email</span><b>{EMAIL}</b></a>
        <a href={LINKEDIN} target="_blank" rel="noreferrer"><span>LinkedIn</span><b className="c-m">linkedin.com/in/kowsya-mutkundu</b></a>
        <a href={GITHUB} target="_blank" rel="noreferrer"><span>GitHub</span><b>github.com/Kowsya</b></a>
      </div>
    </section>
  )
}
