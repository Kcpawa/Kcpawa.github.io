import { useEffect, useState } from 'react'
import { profile, stats, skills, experience, projects, education, strengths, languages } from './data.js'

const NAV = ['About', 'Skills', 'Experience', 'Projects', 'Contact']
const THEMES = ['editorial', 'midnight', 'terminal', 'ocean', 'sunset']

function ThemeSwitcher() {
  const params = new URLSearchParams(window.location.search)
  const [theme, setTheme] = useState(params.get('theme') || 'editorial')
  if (!params.has('theme')) return null
  const pick = (t) => {
    setTheme(t)
    if (t === 'editorial') delete document.documentElement.dataset.theme
    else document.documentElement.dataset.theme = t
    const p = new URLSearchParams(window.location.search)
    p.set('theme', t)
    window.history.replaceState(null, '', `?${p}${window.location.hash}`)
  }
  return (
    <div className="theme-switcher" role="group" aria-label="Preview themes">
      {THEMES.map((t) => (
        <button key={t} className={t === theme ? 'active' : ''} aria-pressed={t === theme} onClick={() => pick(t)}>
          {t}
        </button>
      ))}
    </div>
  )
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function useScrollProgress() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      setP(h > 0 ? window.scrollY / h : 0)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return p
}

function Arrow({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

function Badge() {
  return (
    <a href="#contact" className="badge" aria-label="Available for work — contact me">
      <svg viewBox="0 0 200 200" className="badge-text" aria-hidden="true">
        <defs>
          <path id="circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text>
          <textPath href="#circle" textLength="485" lengthAdjust="spacing">Available for work ✦ Open to new roles ✦ </textPath>
        </text>
      </svg>
      <span className="badge-core">
        <Arrow size={30} />
      </span>
    </a>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`header ${scrolled ? 'scrolled' : ''} ${open ? 'menu-open' : ''}`}>
      <div className="container nav">
        <a href="#top" className="logo" onClick={() => setOpen(false)}>
          pawan<span>.</span>
        </a>
        <nav className={open ? 'open' : ''} aria-label="Main">
          {NAV.map((n, i) => (
            <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)}>
              <sup>0{i + 1}</sup>
              {n}
            </a>
          ))}
        </nav>
        <a href={`mailto:${profile.email}`} className="btn btn-dark nav-cta">
          Let's talk <Arrow size={16} />
        </a>
        <button className="menu-btn" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="hero-meta">
          <span className="mono">( {profile.role} )</span>
          <span className="mono">
            <span className="live" /> {profile.location}
          </span>
        </div>
        <h1 className="hero-title">
          <span className="line">Pawan K C</span>
          <span className="line sub">
            builds <em>scalable</em> apps
          </span>
          <span className="line sub">
            &amp; <em>robust</em> APIs<span className="accent-dot">.</span>
          </span>
        </h1>
        <div className="hero-bottom">
          <p className="hero-lead">
            Full stack developer with <strong>3+ years</strong> shipping Python, Django, FastAPI and React products — from
            document automation to real-time hardware dashboards.
          </p>
          <div className="hero-actions">
            <a className="btn btn-accent" href="#projects">
              See my work <Arrow size={16} />
            </a>
            <a className="btn btn-line" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
          <Badge />
        </div>
        <div className="stats">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Marquee() {
  const words = ['Python', 'React JS', 'Django', 'FastAPI', 'PostgreSQL', 'AWS', 'REST APIs', 'RPA', 'n8n', 'Arduino']
  const row = [...words, ...words]
  return (
    <div className="marquee-wrap" aria-hidden="true">
      <div className="marquee">
        <div className="marquee-track">
          {row.map((w, i) => (
            <span key={i}>
              {w} <i>✦</i>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

function SectionHead({ num, label, title }) {
  return (
    <div className="section-head reveal">
      <span className="mono label">
        ({num}) {label}
      </span>
      <h2>{title}</h2>
    </div>
  )
}

function Experience() {
  const [open, setOpen] = useState(0)
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHead num="03" label="Experience" title={<>Where I've been <em>building</em></>} />
        <div className="job reveal">
          <div className="job-head">
            <div>
              <h3>{experience.title}</h3>
              <p>{experience.company}</p>
            </div>
            <span className="tag">{experience.period}</span>
          </div>
          <div className="acc">
            {experience.work.map((w, i) => {
              const isOpen = open === i
              return (
                <div key={w.name} className={`acc-item ${isOpen ? 'open' : ''}`}>
                  <button className="acc-btn" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span className="mono acc-num">0{i + 1}</span>
                    <span className="acc-name">{w.name}</span>
                    <span className="acc-icon" aria-hidden="true" />
                  </button>
                  <div className="acc-body">
                    <ul>
                      {w.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  useReveal()
  const progress = useScrollProgress()
  return (
    <>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <Header />
      <ThemeSwitcher />
      <main>
        <Hero />
        <Marquee />

        <section id="about" className="section">
          <div className="container about">
            <SectionHead num="01" label="About" title={<>Turning messy workflows into <em>reliable</em> software</>} />
            <div className="about-body reveal">
              <p className="about-big">{profile.summary}</p>
              <p className="about-small">{profile.summary2}</p>
              <div className="about-lists">
                <div>
                  <h4 className="mono">Strengths</h4>
                  <div className="chips">{strengths.map((s) => <span key={s} className="chip">{s}</span>)}</div>
                </div>
                <div>
                  <h4 className="mono">Languages</h4>
                  <div className="chips">{languages.map((s) => <span key={s} className="chip">{s}</span>)}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section section-alt">
          <div className="container">
            <SectionHead num="02" label="Skills" title={<>The <em>toolkit</em></>} />
            <div className="bento">
              {skills.map((s, i) => (
                <div key={s.group} className={`bento-card b${i} reveal`} style={{ transitionDelay: `${(i % 4) * 60}ms` }}>
                  <span className="mono bento-num">0{i + 1}</span>
                  <h3>{s.group}</h3>
                  <div className="chips">{s.items.map((it) => <span key={it} className="chip">{it}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Experience />

        <section id="projects" className="section section-alt">
          <div className="container">
            <SectionHead num="04" label="Projects" title={<>Selected <em>work</em></>} />
            <div className="projects">
              {projects.map((p, i) => (
                <article key={p.title} className="project reveal" style={{ '--accent': p.accent, transitionDelay: `${(i % 2) * 90}ms` }}>
                  <div className="project-top">
                    <span className="project-num">0{i + 1}</span>
                    <span className="project-arrow"><Arrow size={22} /></span>
                  </div>
                  <h3>{p.title}</h3>
                  <p className="project-sub">{p.subtitle}</p>
                  <p className="project-desc">{p.description}</p>
                  <div className="chips">{p.stack.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="section">
          <div className="container">
            <SectionHead num="05" label="Education" title={<>Academic <em>roots</em></>} />
            <div className="edu">
              {education.map((e) => (
                <div key={e.degree} className="edu-row reveal">
                  <span className="mono">{e.year}</span>
                  <h3>{e.degree}</h3>
                  <span className="edu-school">{e.school}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="container">
            <span className="mono label">(06) Contact</span>
            <h2 className="contact-title reveal">
              Let's build <em>something</em> great together.
            </h2>
            <a className="contact-mail reveal" href={`mailto:${profile.email}`}>
              {profile.email} <Arrow size={28} />
            </a>
            <div className="contact-links reveal">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow size={14} /></a>
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub <Arrow size={14} /></a>
              <a href={`mailto:${profile.email}`}>Email <Arrow size={14} /></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span className="mono">Designed &amp; built with React</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  )
}
