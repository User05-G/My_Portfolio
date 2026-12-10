import { Github, ExternalLink } from 'lucide-react'
import Reveal from './Reveal'
import LinkButton from './LinkButton'
import { isSet } from '../data/portfolio'

export default function ProjectItem({ project, index }) {
  const { title, description, tech, github, live } = project
  return (
    <Reveal as="article" delay={index * 90} className="project">
      <h3>{title}</h3>
      <p>{description}</p>
      <ul className="tags" aria-label="Technologies">{tech.map(t => <li key={t}>{t}</li>)}</ul>
      <div className="project-actions">
        <LinkButton href={github} icon={<Github size={16} />}>GitHub</LinkButton>
        {isSet(live) && <LinkButton href={live} icon={<ExternalLink size={16} />}>Live Demo</LinkButton>}
      </div>
    </Reveal>
  )
}
