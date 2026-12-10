import { Mail, Github, Linkedin } from 'lucide-react'
import Section from './Section'
import Reveal from './Reveal'
import LinkButton from './LinkButton'
import { links, isSet } from '../data/portfolio'

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <Reveal as="p" className="lead">
        Hiring for an internship or a junior role? I’d like to hear about it.
      </Reveal>
      <Reveal delay={100} className="contact-actions">
        <LinkButton className="primary" href={isSet(links.email) ? `mailto:${links.email}` : ''} icon={<Mail size={16} />}>
          {isSet(links.email) ? links.email : 'Email'}
        </LinkButton>
        <LinkButton href={links.github} icon={<Github size={16} />}>GitHub</LinkButton>
        <LinkButton href={links.linkedin} icon={<Linkedin size={16} />}>LinkedIn</LinkButton>
      </Reveal>
    </Section>
  )
}
