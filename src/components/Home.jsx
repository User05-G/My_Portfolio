import { Github, Linkedin } from 'lucide-react'
import { links, isSet } from '../data/portfolio'

const go = id => e => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }

function Social({ href, label, children }) {
  return isSet(href)
    ? <a className="icon-btn" href={href} target="_blank" rel="noreferrer" aria-label={label}>{children}</a>
    : <button className="icon-btn pending" aria-disabled="true" title={`Placeholder: add your ${label} link in src/data/portfolio.js`} aria-label={`${label} (link pending)`}>{children}</button>
}

export default function Home() {
  return (
    <section id="home" className="hero">
      <div className="wrap">
        <p className="hero-line" style={{ '--i': 0 }}>Hi, I’m</p>
        <h1 className="hero-name" style={{ '--i': 1 }}>Pramod Reddy Gejjali</h1>
        <p className="hero-role" style={{ '--i': 2 }}>Software Engineer<span className="caret" aria-hidden="true" /></p>
        <p className="hero-tag" style={{ '--i': 3 }}>
          Third-year CSE student who likes turning ideas into working software, from clean interfaces to the logic behind them.
        </p>
        <div className="hero-cta" style={{ '--i': 4 }}>
          <a className="btn primary" href="#projects" onClick={go('projects')}>View Projects</a>
          <a className="btn" href="#contact" onClick={go('contact')}>Contact Me</a>
          <span className="socials">
            <Social href={links.github} label="GitHub"><Github size={18} /></Social>
            <Social href={links.linkedin} label="LinkedIn"><Linkedin size={18} /></Social>
          </span>
        </div>
      </div>
    </section>
  )
}
