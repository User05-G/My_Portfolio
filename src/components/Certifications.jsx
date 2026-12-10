import { Award, ExternalLink } from 'lucide-react'
import Section from './Section'
import Reveal from './Reveal'
import LinkButton from './LinkButton'
import { links } from '../data/portfolio'

export default function Certifications() {
  return (
    <Section id="certifications" title="Certifications">
      <div className="certs">
        <Reveal className="cert">
        <Award size={28} aria-hidden="true" className="cert-icon" />
        <div>
          <h3>AWS Cloud Certification</h3>
          <p>Amazon Web Services (AWS)</p>
          <LinkButton href={links.certificate1} icon={<ExternalLink size={16} />}>View certificate</LinkButton>
        </div>
        </Reveal>
        <Reveal className="cert">
          <Award size={28} aria-hidden="true" className="cert-icon" />
          <div>
            <h3>Internship Certificate</h3>
            <p>AWS Cloud Computing(Domain)</p>
            <LinkButton href={links.certificate2} icon={<ExternalLink size={16} />}>View certificate</LinkButton>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
