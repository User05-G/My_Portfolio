import { isSet } from '../data/portfolio'

// Renders a real link when a URL is set; otherwise a clearly marked placeholder.
export default function LinkButton({ href, icon, children, className = '' }) {
  if (isSet(href)) {
    return <a className={`btn ${className}`} href={href} target="_blank" rel="noreferrer">{icon}{children}</a>
  }
  return (
    <button type="button" className={`btn pending ${className}`} title="Placeholder: add your link in src/data/portfolio.js" aria-disabled="true">
      {icon}{children} <small>(link pending)</small>
    </button>
  )
}
