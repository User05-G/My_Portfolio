import Section from './Section'
import Reveal from './Reveal'

export default function Education() {
  return (
    <Section id="education" title="Education">
      <Reveal className="timeline">
        <div className="tl-dot" aria-hidden="true" />
        <p className="tl-years">2024–2028 · Currently in 3rd year</p>
        <h3>Bachelor of Technology (B.Tech)</h3>
        <p>Computer Science and Engineering</p>
        <p>Madanapalle Institute of Technology &amp; Science</p>
        <p className="cgpa"><strong>9.67</strong> CGPA</p>
      </Reveal>
    </Section>
  )
}
