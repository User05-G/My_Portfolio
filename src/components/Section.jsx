import Reveal from './Reveal'

export default function Section({ id, title, wide = false, children }) {
  return (
    <section id={id} className="section">
      <div className={`wrap split ${wide ? 'wide' : ''}`}>
        <Reveal as="h2" className="section-title">{title}</Reveal>
        <div className="section-body">{children}</div>
      </div>
    </section>
  )
}