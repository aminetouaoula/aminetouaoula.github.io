import { useEffect, useState } from 'react'
import './index.css'

const NAME = 'Touaoula Mohamed Amine'
const ROLES = [
  'Performance Systems Engineer',
  'Embedded Systems Engineer',
  'C++ · Cache behavior',
  'Rust · PyO3',
  'Assembly · CPU architecture',
]

function useTyping(text, typeMs = 70, delMs = 35, pause = 1800) {
  const [out, setOut] = useState('')
  useEffect(() => {
    let cancelled = false
    const sleep = ms => new Promise(r => setTimeout(r, ms))
    ;(async () => {
      while (!cancelled) {
        for (let i = 1; i <= text.length && !cancelled; i++) { setOut(text.slice(0, i)); await sleep(typeMs) }
        await sleep(pause)
        for (let i = text.length; i >= 0 && !cancelled; i--) { setOut(text.slice(0, i)); await sleep(delMs) }
        await sleep(300)
      }
    })()
    return () => { cancelled = true }
  }, [text, typeMs, delMs, pause])
  return out
}

function useRoleCycle() {
  const [index, setIndex] = useState(0)
  const role = ROLES[index]
const typed = useTyping(role, 110, 60, 2200)
  useEffect(() => {
    const id = setTimeout(() => setIndex(i => (i + 1) % ROLES.length), 50 * role.length + 28 * role.length + 1300 + 300)
    return () => clearTimeout(id)
  }, [role])
  return typed
}

function Reveal({ children, id, className = '' }) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.15 })
    const el = document.getElementById(id)
    if (el) obs.observe(el)
    return () => obs.disconnect()
  }, [id])
  return <section id={id} className={`wrap reveal ${visible ? 'visible' : ''} ${className}`}>{children}</section>
}

export default function App() {
const name = useTyping(NAME, 130, 70, 2400)
  const role = useRoleCycle()
  const [menuOpen, setMenuOpen] = useState(false)
  const year = new Date().getFullYear()

  const close = () => setMenuOpen(false)

  return (
    <>
      <nav>
        <div className="wrap nav-inner">
          <div className="logo">tm<span>_</span>amine</div>
          <button className="menu-btn" aria-label="Toggle menu" onClick={() => setMenuOpen(o => !o)}>
            {menuOpen ? '✕' : '☰'}
          </button>
          <ul className={menuOpen ? 'open' : ''}>
            <li><a href="#about" onClick={close}>About</a></li>
            <li><a href="#projects" onClick={close}>Projects</a></li>
            <li><a href="#stack" onClick={close}>Stack</a></li>
            <li><a href="#learning" onClick={close}>Learning</a></li>
            <li><a href="#contact" onClick={close}>Contact</a></li>
          </ul>
        </div>
      </nav>

      <header className="hero wrap">
        <div className="eyebrow">&gt; hello, world</div>
        <h1 className="name">
          <span className="ghost" aria-hidden="true">{NAME}</span>
          <span className="typed">{name}<span className="cursor">|</span></span>
        </h1>
        <div className="role">{role}</div>
        <p className="bio">I measure where software spends its cycles, then make it faster and more predictable. Working across CPU architecture, assembly, C++, and Rust.</p>
        <div className="cta">
          <a className="btn primary" href="#projects">View projects</a>
          <a className="btn" href="#contact">Get in touch</a>
        </div>
      </header>

      <Reveal id="about">
        <div className="label">01 / about</div>
        <h2>How I think about software</h2>
        <p className="muted">My background is in data structures and algorithms, CPU architecture, assembly, and C. I care about what the hardware actually does, and I use that to make real measurements and real improvements.</p>
        <div className="grid">
          <div className="card"><h3>⚡ Performance</h3><p>Profiling, cache and branch behavior, benchmarking.</p></div>
          <div className="card"><h3>🔧 Embedded</h3><p>Hardware-near C and C++, real-time constraints.</p></div>
          <div className="card"><h3>🦀 Systems</h3><p>Rust tooling, including Python bindings with PyO3.</p></div>
          <div className="card"><h3>🌐 Full-stack</h3><p>TypeScript, Nest.js, React, and JavaScript.</p></div>
        </div>
      </Reveal>

      <Reveal id="projects">
        <div className="label">02 / projects</div>
        <h2>Featured work</h2>
        <div className="grid projects">
          <div className="card project">
            <h3>⚡ ProofLab</h3>
            <p>Rust-based tooling for performance measurement, with Python bindings through PyO3.</p>
            <div className="status">● Stack: Rust · PyO3</div>
            <div className="tags"><span className="tag">Rust</span><span className="tag">PyO3</span><span className="tag">Benchmarking</span></div>
            <a className="repo" href="https://github.com/aminetouaoula/prooflab">View on GitHub →</a>
          </div>
          <div className="card project">
            <h3>🧪 CacheLab</h3>
            <p>Current work on cache behavior and low-level performance in C++.</p>
            <div className="status">● In progress</div>
            <div className="tags"><span className="tag">C++</span><span className="tag">Cache</span><span className="tag">Performance</span></div>
            <a className="repo" href="https://github.com/aminetouaoula/cachelab">View on GitHub →</a>
          </div>
        </div>
      </Reveal>

      <Reveal id="stack">
        <div className="label">03 / stack</div>
        <h2>Tools and languages</h2>
        <div className="tags">
          {['C', 'C++', 'Rust', 'Assembly', 'Python', 'JavaScript', 'TypeScript', 'React', 'Nest.js', 'Linux', 'Git'].map(t => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      </Reveal>

      <Reveal id="learning">
        <div className="label">04 / learning</div>
        <h2>Education & growth</h2>
        <div className="timeline">
          <div><strong>Computer Architecture & Analysis</strong><span>Princeton University · in progress</span></div>
          <div><strong>Real-Time Operating Systems</strong><span>University of Colorado Boulder · next</span></div>
          <div><strong>Performance tools</strong><span>perf, Valgrind, Google Benchmark, hyperfine, GDB</span></div>
        </div>
      </Reveal>

      <Reveal id="contact">
        <div className="label">05 / contact</div>
        <h2>Let's build something fast</h2>
        <p className="muted">Open to performance engineering and embedded systems roles, and to conversations about low-level software.</p>
        <div className="cta">
          <a className="btn primary" href="mailto:touaoulamohamedamine01@gmail.com">Email me</a>
          <a className="btn" href="https://www.linkedin.com/in/touaoula-mohamed-amine-7633a9273">LinkedIn</a>
          <a className="btn" href="https://github.com/aminetouaoula">GitHub</a>
        </div>
      </Reveal>

      <footer>
        <div className="wrap footer-inner">
          <span>© {year} Touaoula Mohamed Amine</span>
          <span>Built with React</span>
        </div>
      </footer>
    </>
  )
}
