import { useEffect, useState } from 'react'
import { profile, stats, skills, experience, projects, education, strengths, languages } from './data.js'

const NAV = ['About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact']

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
      { threshold: 0.12 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function Typing({ words }) {
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [del, setDel] = useState(false)
  useEffect(() => {
    const word = words[i % words.length]
    const t = setTimeout(
      () => {
        if (!del && text === word) return setDel(true)
        if (del && text === '') {
          setDel(false)
          return setI((n) => n + 1)
        }
        setText(del ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
      },
      !del && text === word ? 1600 : del ? 40 : 85
    )
    return () => clearTimeout(t)
  }, [text, del, i, words])
  return (
    <span className="typing">
      {text}
      <span className="caret" />
    </span>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav">
        <a href="#top" className="logo">
          <span className="logo-mark">PK</span> Pawan K C
        </a>
        <button className="menu-btn" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <nav className={open ? 'open' : ''}>
          {NAV.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)}>
              {n}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="blob b1" />
      <div className="blob b2" />
      <div className="container hero-inner">
        <p className="eyebrow">
          <span className="dot" /> Available for opportunities · {profile.location}
        </p>
        <h1>
          Hi, I'm <span className="grad">{profile.name}</span>
        </h1>
        <h2 className="hero-role">
          I build <Typing words={['scalable web apps.', 'robust REST APIs.', 'automation workflows.', 'real-time dashboards.']} />
        </h2>
        <p className="hero-sub">
          {profile.role} — {profile.tagline}
        </p>
        <div className="cta">
          <a className="btn primary" href="#projects">View my work</a>
          <a className="btn ghost" href={`mailto:${profile.email}`}>Get in touch</a>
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

function Section({ id, kicker, title, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="kicker">{kicker}</span>
          <h2>{title}</h2>
        </div>
        {children}
      </div>
    </section>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <Header />
      <main>
        <Hero />

        <Section id="about" kicker="01 · About" title="Turning complex workflows into reliable software">
          <div className="about reveal">
            <div>
              <p>{profile.summary}</p>
              <p>{profile.summary2}</p>
            </div>
            <aside className="card about-card">
              <h3>Strengths</h3>
              <div className="chips">{strengths.map((s) => <span key={s} className="chip">{s}</span>)}</div>
              <h3>Languages</h3>
              <div className="chips">{languages.map((s) => <span key={s} className="chip">{s}</span>)}</div>
            </aside>
          </div>
        </Section>

        <Section id="skills" kicker="02 · Skills" title="Technical toolkit">
          <div className="skills-grid">
            {skills.map((s, idx) => (
              <div key={s.group} className="card skill reveal" style={{ transitionDelay: `${idx * 50}ms` }}>
                <h3>{s.group}</h3>
                <div className="chips">{s.items.map((i) => <span key={i} className="chip">{i}</span>)}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" kicker="03 · Experience" title="Where I've worked">
          <div className="card exp reveal">
            <div className="exp-head">
              <div>
                <h3>{experience.title}</h3>
                <p className="muted">{experience.company}</p>
              </div>
              <span className="pill">{experience.period}</span>
            </div>
            <div className="timeline">
              {experience.work.map((w) => (
                <div key={w.name} className="tl-item">
                  <span className="tl-dot" />
                  <h4>{w.name}</h4>
                  <ul>{w.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="projects" kicker="04 · Projects" title="Key projects">
          <div className="projects">
            {projects.map((p, idx) => (
              <article key={p.title} className="card project reveal" style={{ '--accent': p.accent, transitionDelay: `${idx * 70}ms` }}>
                <span className="proj-num">0{idx + 1}</span>
                <h3>{p.title}</h3>
                <p className="proj-sub">{p.subtitle}</p>
                <p>{p.description}</p>
                <div className="chips">{p.stack.map((t) => <span key={t} className="chip small">{t}</span>)}</div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="education" kicker="05 · Education" title="Academic background">
          <div className="edu">
            {education.map((e) => (
              <div key={e.degree} className="card edu-item reveal">
                <span className="pill">{e.year}</span>
                <h3>{e.degree}</h3>
                <p className="muted">{e.school}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="contact" kicker="06 · Contact" title="Let's build something together">
          <div className="card contact reveal">
            <p>
              I'm open to full stack and backend roles, freelance work and collaborations. The fastest way to reach me is email or LinkedIn.
            </p>
            <div className="contact-links">
              <a className="btn primary" href={`mailto:${profile.email}`}>✉ {profile.email}</a>
              <a className="btn ghost" href={profile.linkedin} target="_blank" rel="noreferrer">in LinkedIn</a>
              <a className="btn ghost" href={profile.github} target="_blank" rel="noreferrer">⌥ GitHub</a>
            </div>
          </div>
        </Section>
      </main>
      <footer className="footer">
        <div className="container">© {new Date().getFullYear()} {profile.name} · Built with React</div>
      </footer>
    </>
  )
}
