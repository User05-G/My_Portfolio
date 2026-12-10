import Section from './Section'
import Reveal from './Reveal'
import { skills } from '../data/portfolio'

export default function Skills() {
  return (
    <Section id="skills" title="Skills" wide>
      <div className="skill-grid">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={i * 70} className="skill-card">
            <h3>{s.group}</h3>
            <ul>
              {s.items.map(t => <li key={t}>{t}</li>)}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}