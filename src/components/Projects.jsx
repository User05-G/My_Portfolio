import Section from './Section'
import ProjectItem from './ProjectItem'
import { projects } from '../data/portfolio'

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="projects">
        {projects.map((p, i) => <ProjectItem key={p.title} project={p} index={i} />)}
      </div>
    </Section>
  )
}
