import Section from './Section'
import Reveal from './Reveal'

export default function About() {
  return (
    <Section id="about" title="About">
      <Reveal as="p" className="lead">
        I’m G. Pramod Reddy, a third-year Computer Science and Engineering student at Madanapalle Institute of Technology &amp; Science.
      </Reveal>
      <Reveal as="p" delay={100}>
        I enjoy exploring technology, building practical applications, and solving problems through code. My interests include Full-Stack Development, Java, React, and AWS.
      </Reveal>
      <Reveal as="p" delay={200}>
        I keep improving through hands-on projects and by learning new tools, with the goal of becoming a skilled Full-Stack Developer.
      </Reveal>
    </Section>
  )
}
